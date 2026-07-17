export type SignalCategory =
  | "AI"
  | "Economics"
  | "Manufacturing"
  | "Systems"
  | "Society";

export interface SignalItem {
  id: string;
  title: string;
  summary: string;
  category: SignalCategory;
  readTime: string;
  publishedAt: string;
}
