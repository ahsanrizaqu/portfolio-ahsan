import type {
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";

export type PixelCardProps = {
  variant?: "default" | "blue" | "yellow" | "pink";
  gap?: number;
  speed?: number;
  colors?: string;
  noFocus?: boolean;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
};

declare function PixelCard(
  props: PixelCardProps,
): ReactElement;

export default PixelCard;