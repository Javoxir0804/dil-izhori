# Dil izhori — 3D animatsion sahifa

Bitta havola (`/l/<slug>`) orqali ochiladigan, sahna-sahna dil izhori / minnatdorlik sahifasi.

**Bosqichlar:** konvert (Ochish) → tanishuv + surat → sabablar kartochkalari (bosilganda 3D aylanadi) → asosiy gap → «Ha» / «O‘ylab ko‘ray» javobi (konfetti + 3D yurak).

**Uslublar:** `sokin`, `romantik`, `quvnoq`, `minnat` (minnatdorlik). Har birida o‘z rangi, shrifti, Three.js sahnasi va musiqa ohangi bor.

## Sozlash
`index.html` ichidagi `<script id="dil-config">` blokini to‘ldiring:

```json
{
  "slug": "s1a9f2",
  "domain": "domen.uz",
  "style": "romantik",
  "preview": false,
  "music": { "enabled": true, "src": "" },
  "answer": { "endpoint": "/api/answer" },
  "content": {
    "to": "Madina", "from": "Aziz",
    "cover": { "line": "Sizga kichik xabar bor", "button": "Ochish" },
    "meet": { "title": "Ilk eslatma", "text": "...", "caption": "...", "image": "img/1.jpg" },
    "reasons": { "title": "Nega aynan siz?", "cards": [{ "h": "Kulgingiz", "t": "..." }] },
    "main": { "text": "..." },
    "answer": { "q": "...", "yes": "Ha ❤️", "no": "Biroz o‘ylab ko‘ray 🙂",
                "yesMsg": ["Sarlavha", "Matn"], "noMsg": ["Sarlavha", "Matn"] }
  }
}
```
- `content: null` va `preview: true` bo‘lsa — 4 uslubning namunaviy matnlari va uslub tugmalari chiqadi.
- `image` bo‘sh bo‘lsa, ichki SVG illyustratsiya ko‘rsatiladi.
- Musiqa faqat «Ochish» bosilganda, past ovozda boshlanadi (ichki generativ ohang yoki `music.src` dagi fayl). Yuqori o‘ngdagi tugma bilan o‘chiriladi.
- Uslubni havola orqali ham tanlash mumkin: `#sokin`, `#romantik`, `#quvnoq`, `#minnatdorlik`.

## Telegram javobi
Vercel loyihasida `TELEGRAM_BOT_TOKEN` va `TELEGRAM_CHAT_ID` muhit o‘zgaruvchilarini qo‘shing. Mehmon javobi `/api/answer` orqali botingizga xabar bo‘lib keladi. Ular qo‘shilmaguncha sahifa «namuna rejimi» deb ko‘rsatadi.

## Maxfiylik
Har sahifa tasodifiy `slug` bilan ochiladi (bo‘lmasa avtomatik yaratiladi). O‘chirish/yashirish konstruktor (bot) bazasi orqali amalga oshiriladi — bu shablon faqat ko‘rinish qismi.
