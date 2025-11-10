import { tv, type VariantProps } from "tailwind-variants";

export const textVariants = tv({
  base: "font-sans text-gray-100",
  variants: {
    variant: {
      "heading-large": "text-2xl leading-[130%] font-bold",
      "heading-medium": "text-xl leading-[130%] font-bold",
      "heading-small": "text-base leading-[130%] font-bold",
      "paragraph-large": "text-base leading-[150%] font-normal text-gray-200",
      "paragraph-medium": "text-sm leading-[150%] font-normal text-gray-200",
      "paragraph-small": "text-xs leading-[150%] font-medium text-gray-200",
      "label-medium": "text-base leading-[150%] font-semibold",
      "label-small": "text-sm leading-[150%] font-semibold",
      "label-small-bold": "text-sm leading-[160%] font-bold",
      "label-extra-small": "text-xs leading-[150%] font-normal text-gray-200",
      "input-text": "text-base leading-[150%] font-normal text-gray-100",
    },
  },
  defaultVariants: {
    variant: "paragraph-medium",
  },
});

export type textVariantsProps = VariantProps<typeof textVariants>;
