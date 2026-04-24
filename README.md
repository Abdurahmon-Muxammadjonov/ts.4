# Sport News (Next.js + Tailwind)

Sport yangiliklari uchun landing sahifa va alohida news page loyihasi.

## Ishga tushirish

```bash
npm install
npm run dev
```

Brauzerda oching: `http://localhost:3000`

## Asosiy funksiyalar

- Home sahifada bo‘limlar ketma-ket joylashgan (`Hero → Category → Trending → Sports Article → Recent/Ranking`)
- Navbar orqali `Home`, `Category` va boshqa bo‘limlarga animatsiyali (smooth) scroll
- `News page` route (`/sports-article`) ichida:
	- sharh qoldirish (`Koment`) formasi
	- 2 ta tarmoqqa ulashish (`Telegram`, `Facebook`) share tugmalari
	- news/product yuborish formasi (`Yuborish`)

## Route'lar

- `/`
- `/category`
- `/trending-news`
- `/recent-news`
- `/clubs-ranking`
- `/sports-article`
- `/about`
- `/contact`
