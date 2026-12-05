export async function onRequestPost({ request, env }) {
  const json = (data, status = 200) => new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store" }
  });

  const origin = request.headers.get("Origin");
  const requestUrl = new URL(request.url);
  if (origin && new URL(origin).host !== requestUrl.host) {
    return json({ error: "Request not allowed." }, 403);
  }

  let body;
  try { body = await request.json(); } catch { return json({ error: "Invalid request." }, 400); }

  // Quiet honeypot for basic bot filtering.
  if (typeof body.company_website === "string" && body.company_website.trim()) {
    return json({ ok: true });
  }

  const name = String(body.name || "").trim();
  const email = String(body.email || "").trim();
  const subject = String(body.subject || "").trim();
  const message = String(body.message || "").trim();
  const acknowledged = body.privacy_acknowledged === "yes";

  if (!name || name.length > 100 || !subject || subject.length > 160 ||
      !message || message.length > 5000 || !acknowledged ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return json({ error: "Please check the form fields and try again." }, 400);
  }
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL || !env.CONTACT_FROM_EMAIL) {
    return json({ error: "Support form is not configured yet. Please email support@catalogschema.com." }, 503);
  }

  const textBody = [
    "New CatalogSchema website contact request",
    "",
    `Name: ${name}`,
    `Email: ${email}`,
    `Subject: ${subject}`,
    "",
    message
  ].join("\n");

  const mailResponse = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${env.RESEND_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      from: env.CONTACT_FROM_EMAIL,
      to: [env.CONTACT_TO_EMAIL],
      reply_to: email,
      subject: `[CatalogSchema Support] ${subject}`,
      text: textBody
    })
  });

  if (!mailResponse.ok) {
    return json({ error: "We could not send your message. Please email support@catalogschema.com." }, 502);
  }
  return json({ ok: true });
}

export async function onRequest({ request }) {
  if (request.method === "OPTIONS") return new Response(null, { status: 204 });
  return new Response("Method not allowed.", {
    status: 405,
    headers: { "Allow": "POST", "content-type": "text/plain; charset=utf-8" }
  });
}
