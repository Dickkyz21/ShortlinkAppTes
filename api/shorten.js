import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const { url, custom } = req.body;
  if (!url) return res.status(400).json({ error: "URL wajib diisi" });

  const id = custom || Math.random().toString(36).substring(2, 8);

  // cek apakah sudah ada custom yang sama
  const { data: existing } = await supabase
    .from("shortlinks")
    .select("*")
    .eq("id", id)
    .single();

  if (existing) {
    return res.status(400).json({ error: "Custom ID sudah dipakai" });
  }

  // simpan ke DB
  const { error } = await supabase.from("shortlinks").insert({ id, url });
  if (error) return res.status(500).json({ error: error.message });

  const shortUrl = `${req.headers.host}/${id}`;
  res.status(200).json({ short: shortUrl });
}