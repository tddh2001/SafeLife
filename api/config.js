// GET /api/config: trả địa chỉ và khóa công khai (publishable) của Supabase cho trình duyệt.
// Giá trị nằm trong biến môi trường của Vercel; ở máy thì trong .env.local.
// Tuyệt đối không trả khóa service_role hay OPENAI_API_KEY ở đây.
export default function handler(req, res) {
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!supabaseUrl || !supabaseKey) {
    res.status(500).json({ error: 'missing_config' });
    return;
  }
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.status(200).json({ supabaseUrl, supabaseKey });
}
