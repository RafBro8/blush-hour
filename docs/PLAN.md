# Blush Hour: the plan

Agreed with the owner on 14 December 2026. Come back to this file before and after each stage.

**What it is:** a demo website for a fictional makeup studio in Orland Park, Illinois. Everyday
appointments happen in the studio, and a team travels to the venue for weddings and events. It is
a showcase for Good Looking Digital and can be sold on as a ready-made site, so the name and
content must be easy to swap.

**The standard:** it has to look great and pop, and be friendly and easy to use and navigate,
above all on a phone.

## What the local research showed (20 businesses, December 2026)

Orland Park, New Lenox, Tinley Park, Bridgeview, Palos Hills, Palos Heights, Hickory Creek.

- **Prices are hidden.** Almost nobody shows a price: a form, or an email swapped for a "rate sheet".
- **Booking is slow.** Bridal artists use "Inquire" forms and reply days later. Studios send
  clients off to Booksy, Fresha or GlossGenius.
- **They all look alike.** The good-looking ones are mostly white, beige and thin serif type.
- **Phone basics are missed:** no tap-to-call, pages that scroll sideways (Beauty by Ann Krause),
  browser tabs titled "Home" (Karen Delgado, Kate K Beauty).
- **About a third have no website at all,** only directory listings (So Beautiful Bridal, Shelby
  Lee, Makeup With Sandii, Faces by Ola). Joyful Brides' site is down for maintenance.
- **Nobody offers Polish,** even where the Polish community is large.

Ideas worth borrowing: a free consultation call (Julie Munn), "check availability" (Updos for I
Dos, Tamara), a simple process in steps (Updos for I Dos), a hygiene page (Fine Makeup Art), gift
cards (Fine Makeup Art), meet the artists (Tamara), a downloadable bridal guide (Windy City Glam),
separate bridal and other-event services (Karen Delgado).

## The wow feature: Plan your Blush Hour

The name is about time, and so is the bride's biggest worry on the morning: "will everyone be
ready on time, and what will it cost?" Nobody local answers either question on their website.

The planner asks:

- the time everyone must be ready by (e.g. photos at 2:00 pm)
- who is getting ready: bride, bridesmaids, mothers, flower girls
- for each person: makeup, hair, or both; airbrush; lashes
- trial, and the venue town (travel)

It shows, as they change answers:

1. **The morning, hour by hour:** when the team arrives, who sits in which chair when, bride last
   with time to spare for photos, finishing before the ready-by time. Drawn as a timeline with the
   clock from the logo.
2. **An estimated total,** line by line, as "from" prices.
3. **One button: "Check my date"**, which sends the whole plan with the enquiry, so the artist
   gets a complete brief instead of "how much for a wedding?".

The plan can also be downloaded or shared (the bride sends it to her bridesmaids). Studio
appointments keep the ordinary service, day, time booking.

## Two more, agreed 14 December 2026

- **Look board** (borrowed from Born to Party's mood board): tap a heart on any gallery photo to
  save looks; the saved looks travel with the booking or the planner's "Check my date". Built
  with the gallery in stage 3.
- **Live try-on:** the phone camera shows the visitor wearing lip and blush colours in real time,
  all on the device, nothing uploaded. The biggest wow and the biggest risk (misaligned lipstick
  looks cheap), so it is **tested on its own first (stage 4)** and only goes on the site if it
  looks genuinely good on real phones.

Considered and left for later: "Match my dress" (photo to suggested shades, reusing Born to
Party's colour code), an illustrated Look Builder.

## Makeup and hair

Confirmed by the owner (14 December 2026): **makeup is the main service, hair is added.**
Makeup-led, with hair offered too. Almost every local bridal team does both, because brides want
one team for the morning. Makeup leads everywhere on the site (the name, the photos, the first
services); hair appears as its own services and in the planner. Hair is data, not design: one
setting removes it if a buyer only does makeup.

## Features

1. **Book and Call always within reach on phones:** a bottom bar with Book, Call and Text.
2. **Studio booking:** service, day, time, confirm, as a working demo. A real client's own tool
   (GlossGenius, Vagaro, Booksy, Square) gets connected instead of us building a booking system.
3. **Plan your Blush Hour** (the wow feature above), which includes check your date and the
   bridal price estimate.
4. **Services and prices menu** with tabs: Bridal, Events, Studio, Lessons. Durations and "from"
   prices.
5. **Gallery with filters:** Bridal, Soft glam, Full glam, Editorial. Full-screen viewer, and a
   before-and-after slider. Hearts save looks to the **Look board**.
6. **Reviews:** star summary, short review cards.
7. **Meet the artists:** photo, specialties, languages ("Speaks Polish").
8. **How it works:** three steps from enquiry to the wedding morning.
9. **Clean kit promise:** a short hygiene section.
10. **FAQ** that opens one question at a time.
11. **Gift cards:** a demo button.
12. **English and Polish switch.**
13. **Demo basics:** a "Demo site" label, noindex (crawling still allowed), the "Designed & Built
    by Good Looking Digital" footer credit, and genuinely fast on phones.

## Look and feel

| Colour | Hex | Use |
| --- | --- | --- |
| Warm ivory | `#FBF6F2` | Background |
| Blush pink | `#F2C4C0` | Soft blocks, highlights |
| Berry | `#8E2F56` | Buttons and headings: the colour that pops |
| Champagne gold | `#C8A27A` | Fine details and lines |
| Deep plum ink | `#2A1B22` | Text, footer |

- **Type:** an elegant display serif for headings (Fraunces or Cormorant) and a clean, friendly
  sans for reading (DM Sans or Inter). Self-hosted, no Google Fonts requests.
- **Logo:** a "Blush Hour" wordmark where the "o" of Hour is a round compact mirror drawn as a
  clock face, its hands at "glam o'clock". A small BH monogram for the browser tab and social
  media. (The owner loved this.)
- **Photos:** 20 to 25 free stock photos (Unsplash or Pexels): brides getting ready, finished
  looks up close, brushes and palettes, a range of skin tones and ages. The list is shown and
  permission asked before downloading. A real client replaces them with her own work.

## Pages (6, each with a Polish version)

1. **Home:** big photo and headline with Book and Plan-your-Blush-Hour buttons; services
   overview; gallery preview; reviews; how it works; Instagram-style grid.
2. **Services & Prices:** the tabbed menu, gift cards, the clean kit promise.
3. **Bridal:** the process, the planner, the FAQ.
4. **Gallery:** filters, before-and-after slider.
5. **About:** the artists, the studio story, Polish spoken.
6. **Book / Contact:** studio booking, map, opening hours, phone and text.

## Build stages (stop for review after each, ask before committing)

1. Design system, logo and Home page
2. Services, Bridal page and the planner
3. Gallery with the Look board, About, and Book / Contact with the booking demo
4. Live try-on, tested on its own first; kept only if it looks genuinely good
5. Polish version
6. Phone testing, speed, automated tests, then deploy to `blush-hour.vercel.app`

**Status: all six stages done, 15 December 2026.** Live at https://blush-hour.vercel.app in
English and Polish (every page has a `/pl` twin). PageSpeed on a phone: 98 to 100 for speed,
100 for accessibility and best practices. The Playwright suite in `e2e/` (every page in both
languages, the planner, booking, Look board and try-on, plus an axe scan of every page) runs on
every push in Chrome, Firefox, Safari (WebKit) and a phone, through `.github/workflows/ci.yml`.

**Home page rule (learned on Born to Party):** the home page only carries what exists nowhere
else, or a light pointer (a filmstrip, a card). No duplicated grids or full previews of other
pages. The menu shows only pages that are built.

**Stack:** Next.js and Tailwind on Vercel, as on the GLD site.

**Site copy rules (as on the GLD site):** no long dashes, no contractions in visitor-facing text
(taglines may keep them), Polish uses a capitalised Ty and avoids gendered second-person forms.
