import { tv, type VariantProps } from "tailwind-variants";

export const inputSingleFileVariants = tv({
  base: `
    flex items-center justify-center w-full
    transition
  `,
  variants: {
    size: {
      md: "h-12",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const inputSingleFileIconWrapperVariants = tv({
  base: "flex items-center justify-center bg-primary group-hover:bg-secondary transition rounded-lg -ms-2",
  variants: {
    size: {
      md: "px-3 h-12",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const inputSingleFileIconVariants = tv({
  base: "fill-gray-500",
  variants: {
    size: {
      md: "w-6 h-6",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export type inputSingleFileVariantsProps = VariantProps<
  typeof inputSingleFileVariants
>;
