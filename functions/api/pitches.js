const JSON_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "X-Content-Type-Options": "nosniff",
  "Cache-Control": "no-store",
};

function respond(payload, status = 200) {
  return new Response(JSON.stringify(payload), { status, headers: JSON_HEADERS });
}

export async function onRequestGet({ env }) {
  if (!env || !env.DB) {
    return respond({ ok: false, error: "Database binding DB is not configured." }, 503);
  }

  try {
    const { results } = await env.DB.prepare(
      `SELECT id, message, nickname, status, created_at
       FROM pitches
       WHERE visibility = 'public' AND status IN ('public', 'adopted')
       ORDER BY id DESC
       LIMIT 20`
    ).all();

    return respond({ ok: true, items: results || [] });
  } catch (err) {
    console.error("D1 GET /api/pitches error:", err);
    return respond({ ok: false, error: "Could not load story pitches." }, 500);
  }
}

export async function onRequestPost({ request, env }) {
  if (!env || !env.DB) {
    return respond({ ok: false, error: "Database binding DB is not configured." }, 503);
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return respond({ ok: false, error: "Please send valid JSON." }, 400);
  }

  if (!body || typeof body !== "object") {
    return respond({ ok: false, error: "Invalid request payload." }, 400);
  }

  // Honeypot field: silently accept bot submissions without writing to D1.
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return respond({ ok: true });
  }

  const rawMessage = typeof body.message === "string" ? body.message : "";
  const message = rawMessage.replace(/\r\n/g, "\n").trim();
  if (message.length < 10) {
    return respond({ ok: false, error: "Please write at least 10 characters." }, 400);
  }
  if (message.length > 500) {
    return respond({ ok: false, error: "Please keep your note under 500 characters." }, 400);
  }

  const rawNick = typeof body.nickname === "string" ? body.nickname.trim() : "";
  const nickname = (rawNick || "Anonymous").slice(0, 40);

  // Strictly validate visibility; never trust client-supplied status.
  const visibility = body.visibility === "public" ? "public" : "private";
  const status = "pending";

  try {
    await env.DB.prepare(
      `INSERT INTO pitches (message, nickname, visibility, status)
       VALUES (?, ?, ?, ?)`
    )
      .bind(message, nickname, visibility, status)
      .run();

    return respond({ ok: true, visibility }, 201);
  } catch (err) {
    console.error("D1 POST /api/pitches error:", err);
    return respond({ ok: false, error: "Could not save your note right now." }, 500);
  }
}
