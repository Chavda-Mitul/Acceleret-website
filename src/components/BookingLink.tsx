import type { MouseEventHandler, ReactNode } from "react";
import { site } from "@/content/site";

/**
 * The primary call to action: the booking page on Google Calendar, in a new tab
 * so the visitor keeps their place on the site. Renders a plain <a>, which is
 * right for an external page and works in server and client components alike.
 */
export function BookingLink({
  className,
  children = site.primaryCta.label,
  onClick,
}: {
  className?: string;
  children?: ReactNode;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
}) {
  return (
    <a href={site.primaryCta.href} target="_blank" rel="noopener noreferrer" className={className} onClick={onClick}>
      {children}
      <span className="sr-only"> (opens Google Calendar in a new tab)</span>
    </a>
  );
}
