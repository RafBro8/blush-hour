import type { L } from "@/lib/i18n";
import { money, prices } from "./prices";

export const process: { title: L; body: L }[] = [
  {
    title: { en: "Plan your morning", pl: "Zaplanuj poranek" },
    body: {
      en: "Use the planner below. In a minute you see the whole morning and the estimate.",
      pl: "Skorzystaj z planera poniżej. W minutę zobaczysz cały poranek i wycenę.",
    },
  },
  {
    title: { en: "Check your date", pl: "Sprawdź termin" },
    body: {
      en: "Send the plan with one tap. We reply within one working day, usually much sooner.",
      pl: "Wyślij plan jednym kliknięciem. Odpowiadamy w ciągu jednego dnia roboczego, zwykle dużo szybciej.",
    },
  },
  {
    title: { en: "Hold it", pl: "Zarezerwuj" },
    body: {
      en: "A 30% retainer and a simple agreement keep your date for you, and only you.",
      pl: "Zaliczka 30% i prosta umowa rezerwują termin dla Ciebie i tylko dla Ciebie.",
    },
  },
  {
    title: { en: "Your trial", pl: "Makijaż próbny" },
    body: {
      en: "Six to ten weeks before, in the studio. Bring your dress colour and the looks you love.",
      pl: "Sześć do dziesięciu tygodni przed ślubem, w studiu. Przynieś kolor sukni i ulubione inspiracje.",
    },
  },
  {
    title: { en: "The morning", pl: "Poranek ślubu" },
    body: {
      en: "We arrive early, set up by the light, and finish before your ready-by time. You just breathe.",
      pl: "Przyjeżdżamy wcześniej, rozstawiamy się przy świetle i kończymy przed umówioną godziną. Ty tylko oddychasz.",
    },
  },
];

/**
 * Bridal FAQ. offersHair hides the answers that only make sense with hair.
 * `enLang: "pl"` marks the one question the English site asks in Polish.
 */
export const faq: { q: L; a: L; hair?: boolean; enLang?: "pl" }[] = [
  {
    q: { en: "How far ahead should I book?", pl: "Z jakim wyprzedzeniem rezerwować?" },
    a: {
      en: "Saturdays from May to October go nine to twelve months ahead. Fridays, Sundays and winter dates often have space at shorter notice, so it is always worth checking.",
      pl: "Soboty od maja do października rezerwuje się dziewięć do dwunastu miesięcy wcześniej. Piątki, niedziele i terminy zimowe często są wolne nawet na krócej przed ślubem, więc zawsze warto zapytać.",
    },
  },
  {
    q: { en: "Do I need a trial?", pl: "Czy makijaż próbny jest konieczny?" },
    a: {
      en: `It is not required, but we recommend it. At the trial (from ${money(prices.trial)}) we try your look, test it in daylight and photos, and agree every detail, so the morning holds no surprises.`,
      pl: `Nie jest obowiązkowy, ale go polecamy. Na makijażu próbnym (od ${money(prices.trial, "pl")}) dobieramy Twój makijaż, sprawdzamy go w świetle dziennym i na zdjęciach i ustalamy każdy szczegół, żeby poranek ślubu obył się bez niespodzianek.`,
    },
  },
  {
    q: { en: "Is there a minimum for weddings?", pl: "Czy przy ślubach obowiązuje minimum osób?" },
    a: {
      en: "On Saturdays from May to October we ask for at least three people, including the bride. Other days have no minimum.",
      pl: "W soboty od maja do października prosimy o co najmniej trzy osoby, łącznie z panną młodą. W inne dni nie ma minimum.",
    },
  },
  {
    q: { en: "Will my makeup last all day and night?", pl: "Czy makijaż wytrzyma cały dzień i noc?" },
    a: {
      en: "Yes. We prepare your skin for your skin type, set in layers and finish with a long-wear spray. You also get a small touch-up kit with your lip colour and blotting papers.",
      pl: "Tak. Przygotowujemy skórę odpowiednio do jej typu, utrwalamy makijaż warstwami i kończymy trwałym utrwalaczem w sprayu. Dostajesz też mały zestaw do poprawek z Twoim kolorem ust i bibułkami matującymi.",
    },
  },
  {
    q: { en: "Airbrush or traditional makeup?", pl: "Aerograf czy makijaż tradycyjny?" },
    a: {
      en: "Both look beautiful. Airbrush gives a weightless, very even base that photographs beautifully; traditional gives more control for texture and dry skin. We help you choose at the trial.",
      pl: "Oba wyglądają pięknie. Aerograf daje lekki, bardzo równy podkład, który świetnie wychodzi na zdjęciach, a makijaż tradycyjny pozwala lepiej pracować z fakturą skóry i suchą cerą. Pomożemy wybrać na makijażu próbnym.",
    },
  },
  {
    q: { en: "Do you do hair too?", pl: "Czy robicie też fryzury?" },
    a: {
      en: "Yes. Our stylists do updos, half-up styles and soft waves, and place veils and accessories, so one team covers your whole morning.",
      pl: "Tak. Nasze stylistki robią upięcia, półupięcia i miękkie fale oraz wpinają welony i dodatki, więc jeden zespół zajmie się całym Twoim porankiem.",
    },
    hair: true,
  },
  {
    q: {
      en: "Someone needs to leave early for photos. Is that all right?",
      pl: "Ktoś musi wyjść wcześniej na zdjęcia. Czy to problem?",
    },
    a: {
      en: "Of course. Tell us when you check your date and we put them first in the chair.",
      pl: "Skądże. Daj nam znać przy sprawdzaniu terminu, a ta osoba usiądzie na fotelu jako pierwsza.",
    },
  },
  {
    q: { en: "What if I have sensitive skin?", pl: "A jeśli mam wrażliwą skórę?" },
    a: {
      en: "Tell us before the trial. We carry hypoallergenic options and can do a patch test at your trial.",
      pl: "Daj nam znać przed makijażem próbnym. Mamy produkty hipoalergiczne i możemy zrobić test płatkowy podczas próby.",
    },
  },
  {
    q: { en: "Mówicie po polsku?", pl: "Czy możemy rozmawiać po polsku?" },
    a: {
      en: "Tak! Konsultacje, próbny makijaż i poranek ślubu możemy prowadzić po polsku albo po angielsku, jak będzie wygodniej. (Yes, we speak Polish.)",
      pl: "Oczywiście. Konsultację, makijaż próbny i poranek ślubu poprowadzimy po polsku albo po angielsku, jak będzie wygodniej. To duże ułatwienie, gdy część rodziny mówi tylko po polsku.",
    },
    enLang: "pl",
  },
];
