import { tv, type VariantProps } from "tailwind-variants";

export const selectItemVariants = tv({
  base: `
    data-highlighted:outline-none data-highlighted:bg-primary/15
    flex items-center justify-between gap-2 cursor-pointer group
  `,
  variants: {
    size: {
      md: "px-4 py-3",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const selectItemTextVariants = tv({
  base: "group-data-[state=checked]:font-semibold",
});

export const selectItemIndicatorVariants = tv({
  base: "fill-primary",
  variants: {
    size: {
      md: "w-4",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const selectVariants = tv({
  base: `
    group transition outline-none
    flex items-center justify-between gap-2 w-full
    border border-solid border-gray-300 rounded-lg
    data-[state=open]:border-primary
  `,
  variants: {
    size: {
      md: "p-4 h-12",
    },
    disabled: {
      true: "pointer-events-none opacity-50",
    },
  },
  defaultVariants: {
    disabled: false,
    size: "md",
  },
});

export const selectTextVariants = tv({
  base: "text-gray-200",
});

export const selectIconVariants = tv({
  base: "transition fill-gray-300 group-data-[state=open]:fill-primary group-data-[state=open]:rotate-180",
  variants: {
    size: {
      md: "w-4",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

export const selectOptionsWrapperVariants = tv({
  base: `
    border border-solid border-gray-300 mt-2 rounded-lg
    shadow-md overflow-hidden bg-white w-(--radix-select-trigger-width)
  `,
});

export type selectItemVariantsProps = VariantProps<typeof selectItemVariants>;
export type selectVariantsProps = VariantProps<typeof selectVariants>;
