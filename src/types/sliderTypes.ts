export interface SliderI<T extends number | string> {
  basicArr: T[];
  visibleSlidesAmount: number;
  width: number; //%
  direction: "horizontal" | "vertical";
  isCircular: boolean;
  delay: number;
}

export interface ElementI<T extends number | string> {
  index: number;
  value: T;
}
