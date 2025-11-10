import { tv } from "tailwind-variants";

export const navLinkVariants = tv({
  base: "transition text-gray-200 hover:text-secondary px-5 py-3",
  variants: {
    active: {
      true: "text-secondary pointer-events-none cursor-default",
    },
  },
});
