import { ReactNode } from "react";

import { cn } from "@/lib/utils";

interface MaxWidthWrapperProps {
  children: ReactNode;
  className?: string;
  large?: boolean;
}

export default function MaxWidthWrapper({
  children,
  className,
  large,
}: MaxWidthWrapperProps) {
  return (
    <div
      className={cn(
        "container",
        large ? "max-w-screen-2xl" : "max-w-6xl",
        className
      )}
    >
      {children}
    </div>
  );
}
