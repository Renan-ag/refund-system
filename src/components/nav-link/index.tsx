import type { ReactNode } from "react";
import {
  NavLink as RouterNavLink,
  type NavLinkProps as RouterNavLinkProps,
} from "react-router-dom";
import Text from "../text";
import { navLinkVariants } from "./nav-link.variants";

interface NavLinkProps
  extends Omit<RouterNavLinkProps, "className" | "children"> {
  children: ReactNode;
  className?: string;
}

export default function NavLink({
  children,
  className,
  ...props
}: NavLinkProps) {
  return (
    <RouterNavLink
      {...props}
      className={({ isActive }) => (isActive ? "pointer-events-none" : "")}
    >
      {({ isActive }) => (
        <Text
          className={navLinkVariants({ className, active: isActive })}
          variant="label-small"
        >
          {children}
        </Text>
      )}
    </RouterNavLink>
  );
}
