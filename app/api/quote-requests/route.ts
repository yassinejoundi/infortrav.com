import { listQuoteRequests, saveQuoteRequest } from "@/lib/quote-request-store";
import { getAdminSession } from "@/lib/admin-auth";
import { validateQuoteRequest } from "@/lib/quote-request";

const maxRequestBytes = 8_192;

export async function GET() {
  if (!await getAdminSession()) return Response.json({ message: "Connexion requise." }, { status: 401 });
  try {
    return Response.json({ requests: await listQuoteRequests() }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ message: "Les demandes ne sont pas disponibles." }, { status: 503 });
  }
}

async function readJson(request: Request) {
  const reader = request.body?.getReader();
  if (!reader) return { status: 400 as const };

  const chunks: Uint8Array[] = [];
  let size = 0;
  while (true) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > maxRequestBytes) {
      await reader.cancel();
      return { status: 413 as const };
    }
    chunks.push(value);
  }

  const bytes = new Uint8Array(size);
  let offset = 0;
  for (const chunk of chunks) {
    bytes.set(chunk, offset);
    offset += chunk.byteLength;
  }
  try {
    return { data: JSON.parse(new TextDecoder().decode(bytes)) as unknown };
  } catch {
    return { status: 400 as const };
  }
}

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return Response.json({ message: "Format de demande invalide." }, { status: 415 });
  }

  const body = await readJson(request);
  if ("status" in body) {
    return Response.json(
      { message: body.status === 413 ? "Votre demande dépasse la taille autorisée." : "La demande est illisible." },
      { status: body.status },
    );
  }

  const { quote, errors } = validateQuoteRequest(body.data);
  if (Object.keys(errors).length > 0) {
    return Response.json({ message: "Vérifiez les champs indiqués.", errors }, { status: 400 });
  }

  try {
    await saveQuoteRequest(quote);
  } catch {
    return Response.json(
      { message: "Votre demande n’a pas pu être enregistrée. Réessayez dans un instant." },
      { status: 503 },
    );
  }

  return Response.json({ ok: true }, { status: 201 });
}
