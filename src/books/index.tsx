import type { Book } from "src/types";

const centauriArticle = `
# Summary

Since boarding *Centauri-2* as a kid, Percy has known only one way of life: surviving in bleak conditions on Level 5. Sleeping in claustrophobic capsules, eating flavorless rations, and working grueling shifts are simply accepted as unfortunate necessities to keep the spacecraft on its journey to the Alpha Centauri system, where a new life awaits.

But when a routine day plunges Percy into dire circumstances, his ordinary life gets completely upended. Hunted throughout the spaceship, Percy and his best friends, who come to his rescue, are forced to flee Level 5 and fight for their lives. Now on the run, the trio must venture into the ship's unknown corridors and confront unexpected dangers on their quest for answers. Amid the life-threatening escape, Percy has never felt more alive.
`;

export const books: readonly Book[] = [
  {
    title: "Centauri-2",
    slug: "centauri-2",
    published: "2026-12-09",
    description:
      "In the 22nd century, a spaceship is bound for Alpha Centauri to escape a dying Earth.",
    genre: "sci-fi/thriller",
    tagline: "Humanity’s new home is 4.4 light-years away.",
    coverImage: "/images/covers/centauri-2.webp",
    article: centauriArticle,
    wordCount: 93_039,
    paperbackPageCount: 330,
    chapters: 25,
    paragraphs: 2_048,
    sentences: 7_804,
    characters: 436_091,
    amazonUrl: "https://a.co/d/06vvRKPB",
    paperbackPrice: 15,
    ebookPrice: 5,
    typeface: "Minion Pro",
    pov: "Third-person",
  },
];
