import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_KEY
);

export default async function handler(req, res) {
  const { id } = req.query;

  const { data, error } = await supabase
    .from("shortlinks")
    .select("url")
    .eq("id", id)
    .single();

  if (error || !data) {
    return res.status(404).send("Link tidak ditemukan");
  }

  res.writeHead(302, { Location: data.url });
  res.end();
}