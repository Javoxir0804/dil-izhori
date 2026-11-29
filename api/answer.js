// Mehmon javobini Telegram botga yuboradi.
// Vercel → Settings → Environment Variables: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ ok: false });
  const token = process.env.TELEGRAM_BOT_TOKEN, chat = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chat) return res.status(501).json({ ok: false, reason: 'not_configured' });
  const b = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : (req.body || {});
  const slug = String(b.slug || '').replace(/[^a-z0-9-]/gi, '').slice(0, 32);
  const answer = b.answer === 'yes' ? 'Ha ❤️' : 'Biroz o‘ylab ko‘ray 🙂';
  const r = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chat, text: `💌 Dil izhori /l/${slug}\nJavob: ${answer}` })
  });
  return res.status(r.ok ? 200 : 502).json({ ok: r.ok });
}
