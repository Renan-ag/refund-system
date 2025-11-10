import { tv, type VariantProps } from "tailwind-variants";

export const cardVariants = tv({
  base: "rounded-2xl transition",
  variants: {
    variant: {
      default: "bg-gray-500 p-10",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

export type cardVariantsProps = VariantProps<typeof cardVariants>;
