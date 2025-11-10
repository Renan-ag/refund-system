import type { ComponentProps, FC } from "react";
import {
  badgeIconIconVariants,
  badgeIconVariants,
  type badgeIconVariantsProps,
} from "./badge-icon.variants";
import Icon from "../icon";

interface BadgeIconProps extends badgeIconVariantsProps, ComponentProps<"div"> {
  svg: FC<ComponentProps<"svg">>;
}

export default function BadgeIcon({
  size,
  variant,
  svg,
  className,
  ...props
}: BadgeIconProps) {
  return (
    <div className={badgeIconVariants({ size, variant, className })} {...props}>
      <Icon className={badgeIconIconVariants({ size, variant })} svg={svg} />
    </div>
  );
}
