import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import type { QuoteRequest } from "./quote-request";

// shortcut: local disk only, replace with the database before deployment.
export async function saveQuoteRequest(quote: QuoteRequest) {
  const directory = path.join(process.cwd(), ".local-data");
  await mkdir(directory, { recursive: true });
  await appendFile(
    path.join(directory, "quote-requests.ndjson"),
    JSON.stringify({ id: randomUUID(), submittedAt: new Date().toISOString(), ...quote }) + "\n",
    { encoding: "utf8", mode: 0o600 },
  );
}
