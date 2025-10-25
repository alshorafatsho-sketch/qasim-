
export type PaperSizeValue = "1:1" | "3:4" | "4:3" | "9:16" | "16:9";

export interface PaperSize {
  name: string;
  value: PaperSizeValue;
}

export interface GeneratedImage {
  id: number;
  src: string;
  prompt: string;
}
