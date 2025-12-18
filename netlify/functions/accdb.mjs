import { getStore } from "@netlify/blobs";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "GET,POST,OPTIONS",
  "Cache-Control": "no-store"
};

export default async (req) => {
  if (req.method === "OPTIONS") {
    return new Response("", { status: 204, headers: cors });
  }

  const store = getStore("acc-support-feedback");
  const key = "db";

  if (req.method === "GET") {
    const db = await store.get(key, { type: "json" });
    return new Response(JSON.stringify(db || {}), {
      status: 200,
      headers: { ...cors, "Content-Type": "application/json; charset=utf-8" }
    });
  }

  if (req.method === "POST") {
    const payload = await req.json();
    await store.setJSON(key, payload);
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { ...cors, "Content-Type": "application/json; charset=utf-8" }
    });
  }

  return new Response(JSON.stringify({ error: "Method not allowed" }), {
    status: 405,
    headers: { ...cors, "Content-Type": "application/json; charset=utf-8" }
  });
};
