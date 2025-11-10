import { dividerVariants, type dividerVariantsProps } from "./divider.variants";

interface DividerProps
  extends React.ComponentProps<"div">,
    dividerVariantsProps {
  orientation?: "horizontal" | "vertical";
}

export default function Divider({
  className,
  orientation = "horizontal",
  ...props
}: DividerProps) {
  return (
    <div className={dividerVariants({ className, orientation })} {...props} />
  );
}
