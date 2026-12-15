"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { FaceLandmarker } from "@mediapipe/tasks-vision";
import photos from "@/data/photos.json";
import { blushShades, lipShades, models } from "@/data/tryon";
import { renderFrame, steady, type Landmarks, type Look } from "@/lib/tryon/render";
import { bookHref, plannerHref } from "@/lib/site";
import { useTryOnLook } from "@/lib/tryonLook";

type Mode = "idle" | "loading" | "camera" | "photo" | "error";
type Source = { kind: "camera" } | { kind: "model"; index: number } | { kind: "file" };

/** Longest side a photo is worked on at: plenty for a phone screen, quick to track. */
const PHOTO_MAX = 1280;

/**
 * Live try-on: the front camera (or a photo) with lip colour and blush drawn
 * on in real time. Face tracking runs on the device with MediaPipe; frames
 * never leave the browser and nothing is saved unless the visitor saves it.
 */
export function TryOn({ debug = false }: { debug?: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const landmarker = useRef<FaceLandmarker | null>(null);
  const runningMode = useRef<"VIDEO" | "IMAGE">("VIDEO");
  const stream = useRef<MediaStream | null>(null);
  const loop = useRef<number | null>(null);
  const lastTs = useRef(0);
  const smoothed = useRef<Landmarks | null>(null);
  const photo = useRef<{ image: CanvasImageSource; w: number; h: number; lm: Landmarks | null } | null>(null);

  const [mode, setMode] = useState<Mode>("idle");
  const [source, setSource] = useState<Source | null>(null);
  const [error, setError] = useState("");
  const [noFace, setNoFace] = useState(false);
  const [compare, setCompare] = useState(false);
  const [look, setLook] = useState<Look>({ lip: lipShades[4].hex, blush: blushShades[1].hex, strength: 0.75 });
  const [stats, setStats] = useState({ fps: 0, delegate: "", ms: 0 });
  const saved = useTryOnLook();
  const keep = () =>
    saved.save({
      lip: lipShades.find((s) => s.hex === look.lip)?.name ?? null,
      blush: blushShades.find((s) => s.hex === look.blush)?.name ?? null,
    });
  const chosen = look.lip !== null || look.blush !== null;

  // The camera loop reads these without restarting.
  const lookRef = useRef(look);
  const compareRef = useRef(compare);
  const noFaceRef = useRef(false);
  useEffect(() => {
    lookRef.current = look;
    compareRef.current = compare;
  }, [look, compare]);

  const getLandmarker = useCallback(async () => {
    if (landmarker.current) return landmarker.current;
    const { FaceLandmarker, FilesetResolver } = await import("@mediapipe/tasks-vision");
    const files = await FilesetResolver.forVisionTasks("/tryon/wasm");
    const create = (delegate: "GPU" | "CPU") =>
      FaceLandmarker.createFromOptions(files, {
        baseOptions: { modelAssetPath: "/tryon/face_landmarker.task", delegate },
        runningMode: "VIDEO",
        numFaces: 1,
      });
    let delegate: "GPU" | "CPU" = "GPU";
    try {
      landmarker.current = await create("GPU");
    } catch {
      // Older phones without WebGL2: slower, but it still works.
      delegate = "CPU";
      landmarker.current = await create("CPU");
    }
    runningMode.current = "VIDEO";
    setStats((s) => ({ ...s, delegate }));
    return landmarker.current;
  }, []);

  const setRunMode = async (lmk: FaceLandmarker, m: "VIDEO" | "IMAGE") => {
    if (runningMode.current === m) return;
    await lmk.setOptions({ runningMode: m });
    runningMode.current = m;
  };

  const stopCamera = useCallback(() => {
    if (loop.current !== null) {
      const v = video.current;
      if (v && "cancelVideoFrameCallback" in v) v.cancelVideoFrameCallback(loop.current);
      cancelAnimationFrame(loop.current);
      loop.current = null;
    }
    stream.current?.getTracks().forEach((t) => t.stop());
    stream.current = null;
    if (video.current) video.current.srcObject = null;
    smoothed.current = null;
  }, []);

  useEffect(
    () => () => {
      stopCamera();
      landmarker.current?.close();
      landmarker.current = null;
    },
    [stopCamera],
  );

  const flagFace = (found: boolean) => {
    if (noFaceRef.current === !found) return;
    noFaceRef.current = !found;
    setNoFace(!found);
  };

  const startCamera = async () => {
    setError("");
    setSource({ kind: "camera" });
    photo.current = null;
    if (!navigator.mediaDevices?.getUserMedia) {
      setMode("error");
      setError("This browser cannot open the camera here. Try a model photo, or one of your own.");
      return;
    }
    setMode("loading");
    try {
      const [lmk, media] = await Promise.all([
        getLandmarker(),
        navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user", width: { ideal: 720 }, height: { ideal: 960 } },
          audio: false,
        }),
      ]);
      await setRunMode(lmk, "VIDEO");
      stopCamera();
      stream.current = media;
      const v = video.current!;
      v.srcObject = media;
      await v.play();
      setMode("camera");

      let frames = 0;
      let windowStart = performance.now();
      let busy = 0;
      const tick = () => {
        const c = canvas.current;
        if (c && v.readyState >= 2 && v.videoWidth) {
          const w = v.videoWidth;
          const h = v.videoHeight;
          if (c.width !== w || c.height !== h) {
            c.width = w;
            c.height = h;
          }
          let now = performance.now();
          if (now <= lastTs.current) now = lastTs.current + 1;
          lastTs.current = now;
          const t0 = performance.now();
          const raw = lmk.detectForVideo(v, now).faceLandmarks[0] ?? null;
          busy += performance.now() - t0;
          smoothed.current = raw ? steady(smoothed.current, raw) : null;
          flagFace(!!raw);
          renderFrame(c.getContext("2d")!, v, w, h, compareRef.current ? null : smoothed.current, lookRef.current, true);
          frames++;
          const since = now - windowStart;
          if (since > 1000) {
            const fps = Math.round((frames * 1000) / since);
            const ms = Math.round(busy / frames);
            setStats((s) => ({ ...s, fps, ms }));
            frames = 0;
            busy = 0;
            windowStart = now;
          }
        }
        loop.current = "requestVideoFrameCallback" in v ? v.requestVideoFrameCallback(tick) : requestAnimationFrame(tick);
      };
      tick();
    } catch (e) {
      stopCamera();
      const name = e instanceof DOMException ? e.name : "";
      setMode("error");
      setError(
        name === "NotAllowedError"
          ? "The camera was not allowed. You can allow it in your browser settings, or try a model photo instead."
          : name === "NotFoundError" || name === "OverconstrainedError"
            ? "We could not find a camera on this device. Try a model photo, or one of your own."
            : "The mirror could not start on this device. Try a model photo, or one of your own.",
      );
    }
  };

  /** Draws a photo once; the shades redraw it without tracking the face again. */
  const showPhoto = async (load: () => Promise<CanvasImageSource & { width: number; height: number }>, next: Source) => {
    setError("");
    stopCamera();
    setSource(next);
    setMode("loading");
    try {
      const [lmk, img] = await Promise.all([getLandmarker(), load()]);
      const scale = Math.min(1, PHOTO_MAX / Math.max(img.width, img.height));
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const work = document.createElement("canvas");
      work.width = w;
      work.height = h;
      work.getContext("2d")!.drawImage(img, 0, 0, w, h);
      await setRunMode(lmk, "IMAGE");
      const lm = lmk.detect(work).faceLandmarks[0] ?? null;
      photo.current = { image: work, w, h, lm };
      flagFace(!!lm);
      setMode("photo");
    } catch {
      setMode("error");
      setError("That photo could not be opened. Try another one.");
    }
  };

  const tryModel = (index: number) =>
    showPhoto(
      async () => {
        const img = new Image();
        img.src = photos[models[index].photo].src;
        await img.decode();
        return img;
      },
      { kind: "model", index },
    );

  const tryFile = (file: File) => showPhoto(() => createImageBitmap(file), { kind: "file" });

  // On a phone, bring the whole mirror into view once it shows a face.
  const live0 = mode === "camera" || mode === "photo";
  useEffect(() => {
    if (live0 && window.innerWidth < 1024) frame.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [live0]);

  // Photos redraw whenever the shades, the strength or compare change.
  useEffect(() => {
    const p = photo.current;
    const c = canvas.current;
    if (mode !== "photo" || !p || !c) return;
    c.width = p.w;
    c.height = p.h;
    renderFrame(c.getContext("2d")!, p.image, p.w, p.h, compare ? null : p.lm, look, false);
  }, [mode, look, compare]);

  const save = () => {
    canvas.current?.toBlob(
      (blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "my-blush-hour-look.jpg";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      },
      "image/jpeg",
      0.92,
    );
  };

  const live = mode === "camera" || mode === "photo";
  const swatch = (group: "lip" | "blush", name: string, hex: string | null) => {
    const chosen = look[group] === hex;
    return (
      <label key={name} className="relative flex w-16 shrink-0 cursor-pointer flex-col items-center gap-1.5 text-center">
        <input
          type="radio"
          name={group}
          checked={chosen}
          onChange={() => setLook((l) => ({ ...l, [group]: hex }))}
          className="peer sr-only"
        />
        <span
          className={`flex h-11 w-11 items-center justify-center rounded-full ring-offset-2 ring-offset-ivory transition peer-focus-visible:ring-2 peer-focus-visible:ring-berry ${
            chosen ? "ring-2 ring-ink" : "ring-1 ring-gold/40"
          }`}
          style={{ background: hex ?? "var(--color-ivory)" }}
        >
          {hex ? null : <span className="text-lg text-ink-soft">&times;</span>}
        </span>
        <span className={`text-[0.7rem] leading-tight ${chosen ? "font-semibold text-ink" : "text-ink-soft"}`}>{name}</span>
      </label>
    );
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_24rem]">
      <div
        ref={frame}
        className="relative mx-auto aspect-[4/5] w-full max-w-md scroll-mt-20 overflow-hidden sm:aspect-[3/4] rounded-[2.5rem] bg-ink shadow-[0_30px_60px_-30px_rgb(42_27_34/0.6)] ring-1 ring-gold/40"
      >
        <canvas
          ref={canvas}
          className={`h-full w-full object-cover ${live ? "" : "invisible"}`}
          aria-label={live ? "Your face with the chosen lip colour and blush" : undefined}
          role="img"
        />
        <video ref={video} muted playsInline className="pointer-events-none absolute h-px w-px opacity-0" aria-hidden="true" />

        {mode === "idle" || mode === "error" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-8 text-center text-ivory">
            <p className="eyebrow !text-blush">Live try-on</p>
            <p className="display text-3xl">Your mirror, with a little colour.</p>
            {error ? (
              <p role="alert" className="rounded-2xl bg-ivory/10 px-4 py-3 text-sm text-ivory/90">
                {error}
              </p>
            ) : (
              <p className="text-sm text-ivory/75">Pick a lip colour and blush, and see them on your own face.</p>
            )}
            <button type="button" onClick={startCamera} className="btn btn-light">
              Start my camera
            </button>
            <button type="button" onClick={() => tryModel(0)} className="text-sm font-semibold text-ivory underline underline-offset-4">
              Or try it on a model photo
            </button>
          </div>
        ) : null}

        {mode === "loading" ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-ivory" aria-live="polite">
            <span className="h-10 w-10 animate-spin rounded-full border-2 border-ivory/30 border-t-blush" aria-hidden="true" />
            <p className="text-sm">Getting the mirror ready...</p>
          </div>
        ) : null}

        {live && noFace ? (
          <p
            aria-live="polite"
            className="absolute inset-x-4 top-4 rounded-full bg-ink/80 px-4 py-2 text-center text-sm text-ivory backdrop-blur"
          >
            {mode === "camera" ? "Look straight at the camera, in good light." : "We could not find a face in this photo."}
          </p>
        ) : null}

        {live ? (
          <div className="absolute inset-x-4 bottom-4 flex justify-between gap-2">
            <button
              type="button"
              onPointerDown={() => setCompare(true)}
              onPointerUp={() => setCompare(false)}
              onPointerLeave={() => setCompare(false)}
              onKeyDown={(e) => (e.key === " " || e.key === "Enter") && setCompare(true)}
              onKeyUp={() => setCompare(false)}
              onContextMenu={(e) => e.preventDefault()}
              className="min-h-11 select-none rounded-full bg-ivory/90 px-4 text-sm font-semibold text-ink backdrop-blur [-webkit-touch-callout:none]"
            >
              {compare ? "Without makeup" : "Hold to compare"}
            </button>
            <button type="button" onClick={save} className="min-h-11 rounded-full bg-berry px-4 text-sm font-semibold text-ivory">
              Save photo
            </button>
          </div>
        ) : null}
      </div>

      <div className="grid gap-6 lg:gap-7">
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Lip colour</legend>
          <div className="-mx-5 mt-3 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:gap-y-3 lg:overflow-visible lg:px-0">
            {lipShades.map((s) => swatch("lip", s.name, s.hex))}
            {swatch("lip", "No lip", null)}
          </div>
        </fieldset>
        <fieldset>
          <legend className="text-sm font-semibold text-ink">Blush</legend>
          <div className="-mx-5 mt-3 flex gap-1 overflow-x-auto px-5 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-wrap lg:gap-y-3 lg:overflow-visible lg:px-0">
            {blushShades.map((s) => swatch("blush", s.name, s.hex))}
            {swatch("blush", "No blush", null)}
          </div>
        </fieldset>
        <label>
          <span className="flex justify-between text-sm font-semibold text-ink">
            Strength <span className="font-normal text-ink-soft">{Math.round(look.strength * 100)}%</span>
          </span>
          <input
            type="range"
            min={0}
            max={100}
            value={Math.round(look.strength * 100)}
            onChange={(e) => setLook((l) => ({ ...l, strength: Number(e.target.value) / 100 }))}
            className="mt-3 w-full accent-berry"
          />
        </label>

        <div>
          <p className="text-sm font-semibold text-ink">Try it on</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={startCamera}
              aria-pressed={source?.kind === "camera"}
              className={`min-h-11 rounded-full px-4 text-sm font-semibold ring-1 ${source?.kind === "camera" ? "bg-berry text-ivory ring-berry" : "bg-white text-ink ring-gold/40"}`}
            >
              My camera
            </button>
            {models.map((m, i) => (
              <button
                key={m.photo}
                type="button"
                onClick={() => tryModel(i)}
                aria-pressed={source?.kind === "model" && source.index === i}
                className={`min-h-11 rounded-full px-4 text-sm font-semibold ring-1 ${source?.kind === "model" && source.index === i ? "bg-berry text-ivory ring-berry" : "bg-white text-ink ring-gold/40"}`}
              >
                {m.label}
              </button>
            ))}
            <label
              className={`inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 text-sm font-semibold ring-1 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-berry ${source?.kind === "file" ? "bg-berry text-ivory ring-berry" : "bg-white text-ink ring-gold/40"}`}
            >
              A photo of mine
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) tryFile(f);
                  e.target.value = "";
                }}
              />
            </label>
          </div>
        </div>

        {chosen ? (
          <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
            <Link href={bookHref} onClick={keep} className="btn btn-primary">
              Book with this look
            </Link>
            <Link href={plannerHref} onClick={keep} className="text-sm font-semibold text-berry underline underline-offset-4">
              Or plan a wedding morning with it
            </Link>
          </div>
        ) : null}

        <p className="rounded-2xl bg-blush-soft px-4 py-3 text-sm text-ink-soft">
          <strong className="text-ink">Private by design.</strong> Your camera and photos stay on your phone. Nothing is recorded, uploaded
          or saved, unless you tap Save photo. Booking with a look only passes on the colour names.
        </p>

        {debug ? (
          <p className="font-mono text-xs text-ink-soft">
            {stats.delegate || "not loaded"} | {stats.fps} fps | {stats.ms} ms per frame | mode {mode}
          </p>
        ) : null}
      </div>
    </div>
  );
}
