import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { quoteLabel, routes } from "@/lib/site";

export function QuoteLink({ inverted = false, current = false }: { inverted?: boolean; current?: boolean }) {
  return (
    <Link
      href={routes.contact}
      className={inverted ? "action action--ink" : "action"}
      aria-current={current ? "page" : undefined}
    >
      {quoteLabel}
      <ArrowUpRightIcon size={18} weight="bold" aria-hidden="true" />
    </Link>
  );
}
