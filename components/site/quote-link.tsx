import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { quoteLabel, routes } from "@/lib/site";
import type { ServiceId } from "@/lib/services";

export function QuoteLink({
  current = false,
  service,
}: {
  current?: boolean;
  service?: ServiceId;
}) {
  const href = service ? { pathname: routes.contact, query: { service } } : routes.contact;

  return (
    <Link
      href={href}
      className="action"
      aria-current={current ? "page" : undefined}
    >
      {quoteLabel}
      <ArrowUpRightIcon size={18} weight="bold" aria-hidden="true" />
    </Link>
  );
}
