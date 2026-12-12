# Mehr — xayriya veb-platformasi

**Fan:** Web dizayn (WBD001) · **Mustaqil ish №1** · **Variant:** 24 — *Xayriya loyihasi uchun veb-platforma dizaynini yaratish*
**Taqdim etiladigan mahsulot:** xayriya loyihalari katalogi, yig'im ko'rsatkichi va yordam formasi.

🔗 **Jonli demo (GitHub Pages):** `https://<username>.github.io/<repo-nomi>/`

> Dizayn Figma o'rniga ishlaydigan HTML/CSS/JS prototip ko'rinishida tayyorlangan (topshiriqda «Figma, Penpot yoki boshqa vosita» ruxsat etilgan).

---

## 1. Loyiha konsepsiyasi

### Muammo
Odamlar xayriya qilishni xohlaydi, lekin ko'pincha: (1) mablag' qayerga sarflanishini bilmaydi, (2) loyihaning haqiqiyligiga ishonmaydi, (3) to'lov jarayoni murakkab va uzun. Tashkilotchilar esa yig'im jarayonini shaffof ko'rsata olmaydi.

### Maqsadli auditoriya
| Guruh | Ehtiyoji |
|---|---|
| **Xayriyachi (18–45 yosh)**, asosan telefonda | Tez, ishonchli va tushunarli to'lov; natijani ko'rish |
| **Doimiy donor** | Har oylik to'lov, hisobotlar |
| **Loyiha tashkilotchisi** | Yig'im holatini ochiq ko'rsatish, ishonch qozonish |

### Foydalanuvchi ehtiyoji va yechim
| Ehtiyoj | Dizayn yechimi |
|---|---|
| «Mablag' qayerga ketadi?» | Yig'im ko'rsatkichi (progress bar), sarf taqsimoti, yangiliklar lentasi |
| «Bu loyiha haqiqiymi?» | «Tasdiqlangan» belgisi, tashkilotchi nomi, ochiq hisobot |
| «Tez yordam bermoqchiman» | Hero'dagi shoshilinch loyiha, oldindan belgilangan summalar, 3 bosqichli forma |
| «Telefonda qulay bo'lsin» | Mobile-first responsive, katta bosiladigan tugmalar (≥48px) |

### Foydalanuvchi yo'li (user flow)
`Bosh sahifa → Loyihalar katalogi (qidiruv/filtr) → Loyiha tafsiloti → Yordam formasi (summa → ma'lumot → to'lov) → Muvaffaqiyat`

## 2. Wireframe
`wireframe.html` — 4 ta asosiy sahifaning desktop va mobil past-aniqlikdagi tuzilmasi (brauzerda oching).

## 3. Yakuniy dizayn
| Sahifa | Fayl |
|---|---|
| Bosh sahifa | `index.html` |
| Loyihalar katalogi (qidiruv, filtr, saralash) | `loyihalar.html` |
| Loyiha tafsiloti (tablar, yig'im holati) | `loyiha.html?id=1` |
| Yordam formasi (3 bosqich, validatsiya) | `yordam.html` |

### Design System (`css/style.css`, `:root`)
- **Ranglar:** asosiy `#0f766e` (teal — ishonch), aksent `#f59e0b` (amber — iliqlik va CTA), matn `#0f1f1d`, muvaffaqiyat `#15803d`, xato `#b91c1c`.
- **Tipografiya:** sarlavhalar — *Manrope* 800, matn — *Inter* 400–700; fluid o'lcham (`clamp`).
- **Oraliqlar:** 8px tizimi; radius 8/14/22px.
- **Komponentlar:** tugmalar (primary/ghost/teal), karta, progress bar, chip, tab, stepper, input, alert, toast.

## 4. Responsive
Breakpointlar: **1024px** (planshet), **820px** (burger-menyu), **600px** (mobil, 1 ustun). Gorizontal skroll yo'q — Playwright bilan 1366px va 390px da tekshirilgan.

## 5. Interaktivlik (prototip holatlari)
- **Hover / focus / active** — tugma, karta, chip, havolalar
- **Loading** — to'lov yuborilayotganda spinner
- **Success** — animatsiyali tasdiq ekrani
- **Error** — real vaqtda validatsiya (telefon, karta, muddat, email, summa)
- Progress bar va raqamlar animatsiyasi, tab (klaviatura bilan), qidiruv + filtr

## 6. Accessibility
- «Asosiy mazmunga o'tish» (skip-link), semantik teglar (`header/nav/main/footer`), `aria-current`, `aria-pressed`, `role="progressbar"`, `role="tablist"`
- Har bir maydonda `label`, xato matni `role="alert"`; xatoda fokus birinchi xato maydoniga o'tadi
- Rang kontrasti WCAG AA; ko'rinadigan `:focus-visible`
- `prefers-reduced-motion` ga hurmat

---

## GitHub Pages'ga joylash
1. GitHub'da yangi repozitoriy yarating (masalan, `mehr-xayriya`).
2. Shu papkadagi barcha fayllarni yuklang (`Add file → Upload files`) yoki:
   ```bash
   git init && git add . && git commit -m "Mehr xayriya platformasi"
   git branch -M main
   git remote add origin https://github.com/<username>/mehr-xayriya.git
   git push -u origin main
   ```
3. **Settings → Pages → Branch: `main` / `(root)` → Save.**
4. 1–2 daqiqadan so'ng sayt `https://<username>.github.io/mehr-xayriya/` manzilida ochiladi — shu havolani LMS'ga yozing.

> Eslatma: ma'lumotlar (loyihalar, summalar, ismlar) xayoliy; to'lov — demo.
