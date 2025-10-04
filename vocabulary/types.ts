export interface Word {
  word: string;
  translation: string;
  sentence: string;
  sentenceEn: string;
}

export interface Vocabulary {
  [category: string]: Word[];
}
