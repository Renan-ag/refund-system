import { tv, type VariantProps } from "tailwind-variants";

export const badgeIconVariants = tv({
  base: "inline-flex items-center justify-center rounded-full",
  variants: {
    variant: {
      default: "bg-gray-400",
    },
    size: {
      md: "p-0.5 w-9 h-9",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
  },
});

export const badgeIconIconVariants = tv({
  variants: {
    variant: {
      default: "fill-primary",
    },
    size: {
      md: "w-5",
    },
  },
  defaultVariants: {
    size: "md",
    variant: "default",
  },
});

export type badgeIconVariantsProps = VariantProps<typeof badgeIconVariants>;
