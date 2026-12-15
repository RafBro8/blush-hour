import { prices } from "./prices";

export const process = [
  { title: "Plan your morning", body: "Use the planner below. In a minute you see the whole morning and the estimate." },
  { title: "Check your date", body: "Send the plan with one tap. We reply within one working day, usually much sooner." },
  { title: "Hold it", body: "A 30% retainer and a simple agreement keep your date for you, and only you." },
  { title: "Your trial", body: "Six to ten weeks before, in the studio. Bring your dress colour and the looks you love." },
  { title: "The morning", body: "We arrive early, set up by the light, and finish before your ready-by time. You just breathe." },
];

/** Bridal FAQ. offersHair hides the answers that only make sense with hair. */
export const faq: { q: string; a: string; hair?: boolean; lang?: string }[] = [
  {
    q: "How far ahead should I book?",
    a: "Saturdays from May to October go nine to twelve months ahead. Fridays, Sundays and winter dates often have space at shorter notice, so it is always worth checking.",
  },
  {
    q: "Do I need a trial?",
    a: `It is not required, but we recommend it. At the trial (from $${prices.trial}) we try your look, test it in daylight and photos, and agree every detail, so the morning holds no surprises.`,
  },
  {
    q: "Is there a minimum for weddings?",
    a: "On Saturdays from May to October we ask for at least three people, including the bride. Other days have no minimum.",
  },
  {
    q: "Will my makeup last all day and night?",
    a: "Yes. We prepare your skin for your skin type, set in layers and finish with a long-wear spray. You also get a small touch-up kit with your lip colour and blotting papers.",
  },
  {
    q: "Airbrush or traditional makeup?",
    a: "Both look beautiful. Airbrush gives a weightless, very even base that photographs beautifully; traditional gives more control for texture and dry skin. We help you choose at the trial.",
  },
  {
    q: "Do you do hair too?",
    a: "Yes. Our stylists do updos, half-up styles and soft waves, and place veils and accessories, so one team covers your whole morning.",
    hair: true,
  },
  {
    q: "Someone needs to leave early for photos. Is that all right?",
    a: "Of course. Tell us when you check your date and we put them first in the chair.",
  },
  {
    q: "What if I have sensitive skin?",
    a: "Tell us before the trial. We carry hypoallergenic options and can do a patch test at your trial.",
  },
  {
    q: "Mówicie po polsku?",
    a: "Tak! Konsultacje, próbny makijaż i poranek ślubu możemy prowadzić po polsku albo po angielsku, jak będzie wygodniej. (Yes, we speak Polish.)",
    lang: "pl",
  },
];
