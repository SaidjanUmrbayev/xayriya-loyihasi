// Xayriya loyihalari ma'lumotlari (demo)
const CATEGORIES = {
  all: "Barchasi",
  health: "Sog'liq",
  edu: "Ta'lim",
  social: "Ijtimoiy yordam",
  eco: "Ekologiya",
  water: "Toza suv",
  animal: "Hayvonlar"
};

const PROJECTS = [
  {
    id: 1, cat: "health", media: "m-health", icon: "heart",
    title: "Kichkina Samirning yurak operatsiyasi",
    short: "5 yoshli Samirga shoshilinch yurak operatsiyasi uchun mablag' yig'amiz.",
    goal: 85000000, raised: 61200000, donors: 412, days: 9, urgent: true,
    region: "Samarqand",
    org: "\"Mehr\" jamg'armasi",
    text: "Samir tug'ma yurak nuqsoni bilan tug'ilgan. Shifokorlar xulosasiga ko'ra, operatsiya keyingi ikki oy ichida o'tkazilishi kerak. Yig'ilgan mablag' to'g'ridan-to'g'ri klinika hisob raqamiga o'tkaziladi va har bir to'lov hisoboti saytda e'lon qilinadi.",
    updates: [
      ["2026-12-08", "Klinika bilan shartnoma imzolandi, operatsiya sanasi belgilandi."],
      ["2026-12-01", "Yig'imning 50% qismiga erishildi. Rahmat!"],
      ["2026-11-24", "Loyiha ishga tushirildi, tibbiy hujjatlar tekshirildi."]
    ]
  },
  {
    id: 2, cat: "edu", media: "m-edu", icon: "book",
    title: "Qishloq maktabiga 30 ta noutbuk",
    short: "Surxondaryodagi 47-maktab o'quvchilari uchun informatika xonasini jihozlaymiz.",
    goal: 120000000, raised: 74500000, donors: 268, days: 21, urgent: false,
    region: "Surxondaryo",
    org: "\"Bilim nuri\" tashabbusi",
    text: "Maktabda 600 dan ortiq o'quvchi bor, lekin informatika xonasida bor-yo'g'i 4 ta eski kompyuter ishlaydi. 30 ta noutbuk va proyektor bilan bolalar zamonaviy dasturlash va raqamli savodxonlikni o'rganish imkoniga ega bo'ladi.",
    updates: [
      ["2026-12-05", "Yetkazib beruvchi tanlandi, narxlar kelishildi."],
      ["2026-11-20", "Loyiha boshlandi."]
    ]
  },
  {
    id: 3, cat: "water", media: "m-water", icon: "drop",
    title: "Orolbo'yi oilalari uchun toza ichimlik suvi",
    short: "Mo'ynoq tumanida 3 ta suv tozalash qurilmasini o'rnatamiz.",
    goal: 150000000, raised: 139000000, donors: 1034, days: 4, urgent: true,
    region: "Qoraqalpog'iston",
    org: "\"Toza suv\" ko'ngillilari",
    text: "Mo'ynoq tumanidagi uch mahallada aholi ichimlik suvini uzoqdan tashib keladi. O'rnatiladigan teskari osmos qurilmalari kuniga 9 000 litr toza suv beradi va 400 dan ortiq oilaga xizmat qiladi.",
    updates: [
      ["2026-12-09", "Birinchi qurilma o'rnatildi va ishga tushirildi!"],
      ["2026-11-15", "Loyiha boshlandi."]
    ]
  },
  {
    id: 4, cat: "social", media: "m-social", icon: "home",
    title: "Yolg'iz keksalarga qishki yordam",
    short: "200 nafar yolg'iz keksaga ko'mir, issiq kiyim va oziq-ovqat to'plami.",
    goal: 60000000, raised: 22800000, donors: 187, days: 30, urgent: false,
    region: "Toshkent viloyati",
    org: "\"Mehr\" jamg'armasi",
    text: "Qish faslida yolg'iz keksalar eng ko'p qiynaladi. Har bir to'plam 300 000 so'm turadi va unga ko'mir, issiq ko'rpa, qishki kiyim hamda bir oylik oziq-ovqat kiradi. Ko'ngillilar to'plamlarni uyma-uy yetkazib beradi.",
    updates: [["2026-12-03", "Dastlabki 50 ta to'plam tarqatildi."]]
  },
  {
    id: 5, cat: "eco", media: "m-eco", icon: "leaf",
    title: "Toshkentda 10 000 tup daraxt",
    short: "Shahar havosini tozalash uchun mahallalarda yashil hududlar yaratamiz.",
    goal: 50000000, raised: 50000000, donors: 2210, days: 0, urgent: false, done: true,
    region: "Toshkent",
    org: "\"Yashil makon\" harakati",
    text: "Loyiha muvaffaqiyatli yakunlandi! Ko'ngillilar bilan birgalikda 12 ta mahallada 10 000 tup ko'chat o'tqazildi va ularga 2 yil davomida parvarish qilinadi.",
    updates: [["2026-11-30", "Yig'im to'liq yakunlandi. Barcha ko'chatlar o'tqazildi."]]
  },
  {
    id: 6, cat: "animal", media: "m-animal", icon: "paw",
    title: "Uysiz hayvonlar boshpanasi",
    short: "Ko'cha hayvonlari uchun isitiladigan boshpana va veterinariya xonasi.",
    goal: 40000000, raised: 9600000, donors: 96, days: 45, urgent: false,
    region: "Buxoro",
    org: "\"Do'stim\" jamiyati",
    text: "Boshpanada hozir 80 dan ortiq it va mushuk bor. Mablag' isitish tizimi, oziq-ovqat va emlash uchun sarflanadi. Har bir hayvonga yangi oila topishga harakat qilamiz.",
    updates: [["2026-12-02", "Loyiha boshlandi."]]
  },
  {
    id: 7, cat: "health", media: "m-health", icon: "heart",
    title: "Ko'rish qobiliyati zaif bolalarga ko'zoynak",
    short: "Maktab o'quvchilarini bepul ko'rikdan o'tkazib, 500 ta ko'zoynak sovg'a qilamiz.",
    goal: 35000000, raised: 27300000, donors: 341, days: 12, urgent: false,
    region: "Farg'ona",
    org: "\"Sog'lom avlod\" ko'ngillilari",
    text: "Ko'p bolalar yomon ko'rgani uchun darsda orqada qolishadi va buni hech kim sezmaydi. Oftalmologlar bilan birga maktablarda bepul ko'rik o'tkazamiz va kerakli ko'zoynaklarni bepul beramiz.",
    updates: [["2026-12-06", "3 ta maktabda ko'rik o'tkazildi."]]
  },
  {
    id: 8, cat: "edu", media: "m-edu", icon: "book",
    title: "Yetim bolalar uchun ingliz tili kursi",
    short: "Mehribonlik uyi tarbiyalanuvchilari uchun 1 yillik bepul til kursi.",
    goal: 45000000, raised: 13400000, donors: 120, days: 38, urgent: false,
    region: "Namangan",
    org: "\"Bilim nuri\" tashabbusi",
    text: "Til bilish — kelajak uchun eng muhim imkoniyatlardan biri. 40 nafar bola tajribali o'qituvchilar bilan bir yil davomida haftasiga 3 marta shug'ullanadi va yakunda xalqaro sertifikat imtihoniga tayyorlanadi.",
    updates: [["2026-12-04", "O'qituvchilar tanlandi."]]
  },
  {
    id: 9, cat: "social", media: "m-social", icon: "home",
    title: "Nogironligi bor yoshlarga kasb-hunar",
    short: "Tikuvchilik va dizayn bo'yicha 3 oylik o'quv kursi va jihozlar.",
    goal: 70000000, raised: 41000000, donors: 256, days: 18, urgent: false,
    region: "Andijon",
    org: "\"Imkon\" markazi",
    text: "Kurs yakunida bitiruvchilar tikuv mashinasi bilan ta'minlanadi va uyda ishlab daromad topish imkoniga ega bo'ladi. Birinchi guruhga 25 nafar ishtirokchi qabul qilinadi.",
    updates: [["2026-11-28", "Birinchi guruh shakllantirildi."]]
  }
];

const ICONS = {
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
  book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>',
  drop: '<path d="M12 2.7l5.7 5.7a8 8 0 1 1-11.3 0z"/>',
  home: '<path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
  paw: '<circle cx="11" cy="4" r="2"/><circle cx="18" cy="8" r="2"/><circle cx="20" cy="16" r="2"/><path d="M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.8 1.2 3.5 3.5 0 0 0-2.4-2.4A3.5 3.5 0 0 1 6 10z"/>'
};
