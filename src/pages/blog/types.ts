export type Section = {
  id: string;
  heading: string;
  text: string[];
  table?: [string[], ...string[][]];
  steps?: string[];
  example?: string;
  calculator?: boolean;
  reconciliation?: boolean;
  sources?: [label: string, url: string][];
};

export type Article = {
  topic: string;
  alt: string;
  summary: string;
  sections: Section[];
};
