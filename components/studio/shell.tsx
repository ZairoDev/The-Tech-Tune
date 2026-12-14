"use client";

import type { ComponentProps, ReactNode } from "react";
import { StudioFooter, StudioHeader } from "./chrome";
import { StudioMotion } from "./interactions";

export function StudioShell({
  children,
  className,
  sharePath,
  contactHref = "#contact",
  header,
}: {
  children: ReactNode;
  className?: string;
  sharePath: string;
  contactHref?: string;
  header?: Pick<ComponentProps<typeof StudioHeader>, "links" | "currentPath" | "actionLabel">;
}) {
  return (
    <StudioMotion>
      <div className={className}>
        <div id="top" />
        <a className="studio-skip" href="#main-content">Skip to content</a>
        <StudioHeader atHome={false} contactHref={contactHref} {...header} />
        <main id="main-content" tabIndex={-1}>{children}</main>
        <StudioFooter sharePath={sharePath} atHome={false} />
      </div>
    </StudioMotion>
  );
}
