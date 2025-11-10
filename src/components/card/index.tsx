import { createElement, type ComponentProps, type JSX } from "react";
import { cardVariants, type cardVariantsProps } from "./card.variants";

interface CardProps extends cardVariantsProps, ComponentProps<"div"> {
  as?: keyof JSX.IntrinsicElements;
}

export default function Card({
  as = "div",
  children,
  className,
  ...props
}: CardProps) {
  return createElement(
    as,
    {
      className: cardVariants({ className }),
      ...props,
    },
    children,
  );
}
