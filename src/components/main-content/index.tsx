import cx from "classnames";
import type { ComponentProps } from "react";

export default function MainContent({
  children,
  className,
  ...props
}: ComponentProps<"main">) {
  return (
    <main className={cx("mt-10", className)} {...props}>
      {children}
    </main>
  );
}
