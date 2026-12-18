// Page titles and descriptions for search engines and link previews, per language.
// Employer pages exist in all languages; worker pages (jobseekers, countries) only in en/ru/uz.
export const SITE_URL = "https://onegroup.uz";
export const EMPLOYER_LANGS = ["en", "bg", "me", "ru", "uz", "ja"];
export const WORKER_LANGS = ["en", "ru", "uz"];

export const seo = {
  home: {
    en: { title: "Workers from Uzbekistan for European Employers | OneJobs", description: "Licensed agency supplying verified, document-ready workers from Uzbekistan for construction, hotels, farms, and transport in Bulgaria, Montenegro, Croatia, Germany, and Turkey. Shortlist in 7–14 days." },
    bg: { title: "Работници от Узбекистан за работодатели в България и Европа | OneJobs", description: "Лицензирана агенция: проверени работници от Узбекистан с готови документи за строителство, хотели, селско стопанство и транспорт. Кандидати за 7–14 дни." },
    me: { title: "Radnici iz Uzbekistana za poslodavce u Crnoj Gori i Evropi | OneJobs", description: "Licencirana agencija: provjereni radnici iz Uzbekistana sa spremnom dokumentacijom za građevinu, hotele, poljoprivredu i transport. Kandidati za 7–14 dana." },
    ru: { title: "Работники из Узбекистана для работодателей в Европе | OneJobs", description: "Лицензированное агентство: проверенные работники из Узбекистана с готовыми документами для строительства, отелей, сельского хозяйства и транспорта. Шорт-лист за 7–14 дней." },
    uz: { title: "Yevropa ish beruvchilari uchun Oʻzbekistondan ishchilar | OneJobs", description: "Litsenziyali agentlik: qurilish, mehmonxona, qishloq xoʻjaligi va transport uchun tekshirilgan, hujjatlari tayyor ishchilar. Nomzodlar 7–14 kunda." },
    ja: { title: "ヨーロッパの企業向け ウズベキスタン人材の紹介 | OneJobs", description: "許可を受けた人材紹介会社。建設、ホテル、農業、運輸の分野で、審査済み・書類完備のウズベキスタン人材をブルガリア、モンテネグロ、クロアチア、ドイツ、トルコへ。7〜14日で候補者リスト。" },
  },
  employers: {
    en: { title: "Hire Workers from Uzbekistan — For Employers | OneJobs", description: "How we recruit, screen, and deliver workers from Uzbekistan: sectors, process, permits, visas, and free worker replacement. Request workers online." },
    bg: { title: "Наемане на работници от Узбекистан — за работодатели | OneJobs", description: "Как подбираме и изпращаме работници от Узбекистан: сектори, процес, разрешения за работа, визи и безплатна замяна на работник. Заявете работници онлайн." },
    me: { title: "Zapošljavanje radnika iz Uzbekistana — za poslodavce | OneJobs", description: "Kako biramo i šaljemo radnike iz Uzbekistana: sektori, proces, radne dozvole, vize i besplatna zamjena radnika. Zatražite radnike online." },
    ru: { title: "Найм работников из Узбекистана — работодателям | OneJobs", description: "Как мы подбираем и направляем работников из Узбекистана: отрасли, процесс, разрешения, визы и бесплатная замена работника. Запросите работников онлайн." },
    uz: { title: "Oʻzbekistondan ishchi yollash — ish beruvchilarga | OneJobs", description: "Oʻzbekistondan ishchilarni qanday tanlab yuboramiz: sohalar, jarayon, ruxsatnomalar, vizalar va ishchini bepul almashtirish." },
    ja: { title: "ウズベキスタン人材の採用 — 企業の皆様へ | OneJobs", description: "ウズベキスタンからの人材の選考と派遣の流れ：対応分野、手続き、就労許可、ビザ、無料の交代保証。オンラインで人材を依頼できます。" },
  },
  agencies: {
    en: { title: "Partnerships for Recruitment Agencies | OneJobs", description: "Share job orders, refer candidates, or white-label our recruitment from Uzbekistan. Partnership models for licensed agencies." },
    bg: { title: "Партньорство за агенции за подбор | OneJobs", description: "Споделяйте заявки, препращайте кандидати или използвайте нашия подбор от Узбекистан под своя марка. Модели за лицензирани агенции." },
    me: { title: "Saradnja za agencije za zapošljavanje | OneJobs", description: "Dijelite zahtjeve, preporučujte kandidate ili koristite naše zapošljavanje iz Uzbekistana pod svojim brendom. Modeli za licencirane agencije." },
    ru: { title: "Партнёрство для кадровых агентств | OneJobs", description: "Обмен заявками, передача кандидатов или white-label подбор из Узбекистана. Модели сотрудничества для лицензированных агентств." },
    uz: { title: "Rekruting agentliklari uchun hamkorlik | OneJobs", description: "Buyurtmalar almashinuvi, nomzodlarni yuborish yoki Oʻzbekistondan rekrutingni oʻz brendingiz ostida. Litsenziyali agentliklar uchun." },
    ja: { title: "人材紹介会社との提携 | OneJobs", description: "求人の共有、候補者の紹介、ウズベキスタンからの人材紹介のホワイトラベル提供。許可を受けた紹介会社向けの提携モデル。" },
  },
  privacy: {
    en: { title: "Privacy Policy | OneJobs", description: "What personal data OneJobs collects through onegroup.uz, why, who we share it with, how long we keep it, and your rights." },
    bg: { title: "Политика за поверителност | OneJobs", description: "Какви лични данни събира OneJobs чрез onegroup.uz, защо, с кого ги споделяме, колко дълго ги пазим и какви са вашите права." },
    me: { title: "Politika privatnosti | OneJobs", description: "Koje lične podatke OneJobs prikuplja putem onegroup.uz, zašto, s kim ih dijelimo, koliko ih čuvamo i koja su vaša prava." },
    ru: { title: "Политика конфиденциальности | OneJobs", description: "Какие персональные данные OneJobs собирает через onegroup.uz, зачем, кому передаёт, сколько хранит и какие у вас права." },
    uz: { title: "Maxfiylik siyosati | OneJobs", description: "OneJobs onegroup.uz orqali qanday shaxsiy maʼlumotlarni yigʻadi, nima uchun, kimga beradi, qancha saqlaydi va huquqlaringiz." },
    ja: { title: "プライバシーポリシー | OneJobs", description: "OneJobsがonegroup.uzで収集する個人情報、その利用目的、共有先、保存期間、皆様の権利について。" },
  },
  terms: {
    en: { title: "Terms of Use | OneJobs", description: "Terms for using onegroup.uz: what the site is for, vacancies, fees and safety, your responsibilities, and applicable law." },
    bg: { title: "Условия за ползване | OneJobs", description: "Условия за ползване на onegroup.uz: предназначение на сайта, обяви, такси и безопасност, вашите задължения и приложимо право." },
    me: { title: "Uslovi korišćenja | OneJobs", description: "Uslovi korišćenja sajta onegroup.uz: namjena sajta, oglasi, naknade i bezbjednost, vaše obaveze i mjerodavno pravo." },
    ru: { title: "Условия использования | OneJobs", description: "Условия использования onegroup.uz: назначение сайта, вакансии, оплата и безопасность, ваши обязанности и применимое право." },
    uz: { title: "Foydalanish shartlari | OneJobs", description: "onegroup.uz saytidan foydalanish shartlari: sayt maqsadi, vakansiyalar, toʻlov va xavfsizlik, majburiyatlaringiz va qoʻllaniladigan huquq." },
    ja: { title: "利用規約 | OneJobs", description: "onegroup.uzの利用規約：サイトの目的、求人情報、料金と安全、ご利用者の責任、準拠法。" },
  },
  jobseekers: {
    en: { title: "Jobs Abroad for Workers from Uzbekistan | OneJobs", description: "Official jobs in Bulgaria, Montenegro, Germany, Turkey, and Croatia. Current vacancies, documents, visa, and travel support." },
    ru: { title: "Работа за рубежом для граждан Узбекистана | OneJobs", description: "Официальная работа в Болгарии, Черногории, Германии, Турции и Хорватии. Актуальные вакансии, документы, визы и дорога." },
    uz: { title: "Xorijda ish — Bolgariya, Chernogoriya, Germaniya, Turkiya, Xorvatiya | OneJobs", description: "Rasmiy ish oʻrinlari, hozirgi vakansiyalar, hujjatlar, viza va yoʻl boʻyicha yordam." },
  },
  countries: {
    en: { title: "Countries We Send Workers To | OneJobs", description: "Bulgaria, Montenegro, Germany, Turkey, and Croatia: salaries, visas, housing, and current vacancies." },
    ru: { title: "Страны трудоустройства | OneJobs", description: "Болгария, Черногория, Германия, Турция и Хорватия: зарплаты, визы, жильё и актуальные вакансии." },
    uz: { title: "Ishchi yuboradigan davlatlarimiz | OneJobs", description: "Bolgariya, Chernogoriya, Germaniya, Turkiya va Xorvatiya: maosh, viza, turar joy va vakansiyalar." },
  },
  country: {
    en: { title: (n) => `Work in ${n}: Salary, Visa, Vacancies | OneJobs`, description: (n) => `Jobs in ${n} for workers from Uzbekistan: salary range, visa type, housing, requirements, documents, and current vacancies.` },
    ru: { title: (n) => `Работа: ${n} — зарплата, виза, вакансии | OneJobs`, description: (n) => `Работа (${n}) для граждан Узбекистана: зарплата, тип визы, жильё, требования, документы и актуальные вакансии.` },
    uz: { title: (n) => `${n}: maosh, viza, vakansiyalar | OneJobs`, description: (n) => `${n} — Oʻzbekiston fuqarolari uchun ish: maosh, viza turi, turar joy, talablar, hujjatlar va hozirgi vakansiyalar.` },
  },
};
