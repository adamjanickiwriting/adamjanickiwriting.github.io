import type { Book } from "src/types";

const centauriSummary = `
Since boarding *Centauri-2* as a kid, Percy has known only one way of life: surviving in bleak conditions on Level 5. Sleeping in claustrophobic capsules, eating flavorless rations, and working grueling shifts are simply accepted as unfortunate necessities to keep the spacecraft on its journey to the Alpha Centauri system, where a new life awaits.

But when a routine day plunges Percy into dire circumstances, his ordinary life gets completely upended. Hunted throughout the spaceship, Percy and his best friends, who come to his rescue, are forced to flee Level 5 and fight for their lives. Now on the run, the trio must venture into the ship's unknown corridors and confront unexpected dangers on their quest for answers. Amid the life-threatening escape, Percy has never felt more alive.`;

const centauriDeepdive = `
## Thank you

First off, I just want to say how much I enjoyed writing this book. Seriously, it was the single most fulfilling thing that I did in all of 2026. So, if you’re here reading this, thank you; whether you read the book or not, I appreciate you being here, even though I assume this is mostly written to myself in the future for posterity so I can look back upon this. But in the event you are reading this and you’re not future Adam, thank you!

## Background and motivation

So, whenever I read books, I normally wonder why the author chose to write about what they did, what motivated them to pen that specific story, beyond supporting their very livelihood. Well, for me, that is quite a pertinent question, given that I’m not an author, and there was no reason I had to write this; I did all of this purely for the love of the game. Simply put, I did this because I _had_ to. I know I’m contradicting my previous sentence, but when I say “had,” I mean I had an idea so potent in my mind that I was forced to write the whole thing down, and relentlessly keep at it until this novel was finished.

More than that, something changed inside of me, fundamentally; I am no longer the same person I was in January 2026. The oversaturation of _it which will not be named_ has made everything super somber and sad to me, so much so that I had such a primal urge to create a piece of art. Something so organic and human, the exact opposite of _it_. I won’t go into it too much here since I recently wrote a 2,000-word essay on this on another website, but there’s something so profoundly human about art and the struggle to create it which is beautiful. So that, in short, is why I wrote _Centauri-2_.

## Story and spoilers

Okay, now is when we’ll actually get into spoilers. Like most things I do, I’m very intentional. So, if you spotted something in the book and you’re wondering whether it was intentional, consult this list of bullets:

1. Was the thing you noticed good or clever? **Yes, this was intentional, so happy you caught it!**
2. Was the thing weird or bad? **No, this was a complete mistake!**

Just kidding… mostly. _Centauri-2_ actually stems from a short story I wrote just over 5 years ago in December, 2021, in a wonderful Short Stories class I took in school, 21W.755. I titled the story _Snowscape_, and it’s a somewhat abbreviated version of Chapter 1 of _Centauri-2_. In _Snowscape_, a father and a son are on a ski trip, with the focus being on describing the lush, beautiful landscape. Then, the protagonist wakes up in a dream chamber in a cracked, desolate wasteland, completely the opposite of the alpine mountainside. So I began this novel with the concept of Somna, and built everything else around that because I was so fascinated by it. The reason why Chapter 1 starts off so slowly _(and admittedly, not the most interesting)_ is that I want to intentionally build up the world that Percy left behind so I can heavily hammer home the contrast between the beautiful ski resort and the bleak setting of Level 5.

The name Percy is an homage to Percy Jackson, who is the first fictional protagonist I loved in a book as a kid. His last name, Oakwood, is again another reinforcement of that nature theme which is very lacking on _Centauri-2_ until Percy and Talia reach Level 50. Speaking of which, I know I go pretty nuts describing Eden's setting, but again, it’s to contrast it with the otherwise grim, dank setting of the rest of the ship. As for Talia, I chose her name because I really like the name. For Rian, I chose a name that I didn’t know anyone in real life with since he comes off as annoying and obnoxious in the first half of the book. For Dr. Valkner and Praxis, I spent some time thinking of names that came off as antagonistic. To me, the easiest way to do that is to find names with really hard, sharp consonants. It also just so happens that Praxis was the name of [my favorite Nerf Gun](https://nerf.fandom.com/wiki/Praxis) as a kid.

## Fun with numbers

Obviously, I’m a nerd, so most numbers in the story have some sort of intentionality behind them. Okay, well, maybe only half of them; now that I think about it, there are a bunch of countdowns in the underbelly which were just completely random. I’ll do my best to go through everything I can remember off the top of my head in chronological order.

1. The epigraph might be my favorite example of using numbers intentionally. I’m not sure how obvious this was, but I thought it was hilarious. The date of the memo I wrote for the epigraph, which details Praxis’ first lie about the colony planet, is dated **04/01/50**, aka April 1st, 2150, aka April Fools’ Day.
2. I never explicitly state where Percy is from; the only place I set it in stone is via the [sales tax](https://taxfoundation.org/data/all/state/sales-tax-rates/) on the hot chocolate. Which I get doesn’t really matter since the odds the state sales tax will be the same in a hundred years are abysmally low, but let me have my fun!
3. Percy’s shoebox number is A22 for no other reason than that I like the number. Rose is in B16, a perfect square, and Talia is in E36, also a perfect square.
4. The book has 25 chapters, again a perfect square, but also because Percy ends the book taking up Irv’s mantle on Level 25 in the Hydroplant; in Chapter 25, Percy is settled on Level 25.
5. The book has 93,039 words, a palindrome number! And there are 2,048 paragraphs, a power of 2!
6. Did you catch the hidden meme on page 177? If not, [this tool](/hex-to-ascii) might help!

I think those are most of the notable ones, or at least the ones I can think of at the moment.

## Wrap-up

So yeah, I think that’s pretty much it. I’ll come back and update this at a later date if I think of anything else cool beyond the story that I’d want to chat about. But again, to echo myself up top, if you made it this far, _thank you_. I seriously enjoyed writing this for the past 7 months; it took up most of my life, and I wouldn’t have it any other way. ‘Til next time!`;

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
    summary: centauriSummary,
    deepdive: centauriDeepdive,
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
