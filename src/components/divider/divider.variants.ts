import { tv, type VariantProps } from "tailwind-variants";

export const dividerVariants = tv({
  base: "w-full h-px ",
  variants: {
    variant: {
      default: "bg-gray-400",
    },
    orientation: {
      horizontal: "w-full h-px",
      vertical: "w-px h-full",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type dividerVariantsProps = VariantProps<typeof dividerVariants>;
