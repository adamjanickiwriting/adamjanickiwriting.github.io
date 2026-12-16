/// <reference types="vite/client" />

export type Children = React.ReactNode | React.ReactNode[];

export type Book = {
  title: string;
  slug: string;
  published: string;
  description: string;
  genre: string;
  tagline: string;
  coverImage: string;
  wordCount: number;
  paperbackPageCount: number;
  chapters: number;
  paragraphs: number;
  sentences: number;
  characters: number;
  amazonUrl: string;
  paperbackPrice: number;
  ebookPrice: number;
  summary: string;
  typeface: string;
  pov: string;
  deepdive: string;
};
