import { appendFile, mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { buildingServices, technicalServices } from "./services";
import type { QuoteRequest } from "./quote-request";

export type StoredQuoteRequest = Omit<QuoteRequest, "service"> & {
  id: string;
  submittedAt: string;
  service: string;
};

type SheetReply = { ok: true; data?: StoredQuoteRequest[] } | { ok: false };

export function isGoogleSheetsConfigured() {
  return Boolean(
    process.env.GOOGLE_SHEETS_ID &&
    process.env.GOOGLE_APPS_SCRIPT_URL &&
    process.env.GOOGLE_APPS_SCRIPT_TOKEN,
  );
}
async function callGoogleSheet(action: "append" | "list", quote?: StoredQuoteRequest) {
  const response = await fetch(process.env.GOOGLE_APPS_SCRIPT_URL!, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      token: process.env.GOOGLE_APPS_SCRIPT_TOKEN,
      action,
      ...(quote ? { quote } : {}),
    }),
    cache: "no-store",
  });
  if (!response.ok) throw new Error("Google Sheets request failed.");
  const result = await response.json() as SheetReply;
  if (!result.ok) throw new Error("Google Sheets rejected the request.");
  return result;
}

function serviceName(id: string) {
  return [...buildingServices, ...technicalServices].find(({ id: serviceId }) => serviceId === id)?.name ??
    (id === "other" ? "Autre / à préciser" : id);
}

export async function saveQuoteRequest(quote: QuoteRequest) {
  const request: StoredQuoteRequest = {
    id: randomUUID(),
    submittedAt: new Date().toISOString(),
    ...quote,
    service: serviceName(quote.service),
  };

  if (isGoogleSheetsConfigured()) {
    await callGoogleSheet("append", request);
    return;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Google Sheets is not configured for production.");
  }

  const directory = path.join(process.cwd(), ".local-data");
  await mkdir(directory, { recursive: true });
  await appendFile(
    path.join(directory, "quote-requests.ndjson"),
    JSON.stringify(request) + "\n",
    { encoding: "utf8", mode: 0o600 },
  );
}

export async function listQuoteRequests(): Promise<StoredQuoteRequest[]> {
  if (isGoogleSheetsConfigured()) {
    const result = await callGoogleSheet("list");
    return (result.data ?? []).map((request) => ({ ...request, service: serviceName(request.service) }))
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("Google Sheets is not configured for production.");
  }

  try {
    const data = await readFile(path.join(process.cwd(), ".local-data", "quote-requests.ndjson"), "utf8");
    return data.split("\n").filter(Boolean).map((line) => {
      const request = JSON.parse(line) as StoredQuoteRequest;
      return { ...request, service: serviceName(request.service) };
    })
      .sort((a, b) => b.submittedAt.localeCompare(a.submittedAt));
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return [];
    throw error;
  }
}
