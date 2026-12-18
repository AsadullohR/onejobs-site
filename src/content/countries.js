// Destination countries. `code` matches the ISO code the vacancy feed derives from each post's flag,
// so a country page lists that country's live vacancies.
// Salary ranges reflect OneJobs' own recent vacancy posts; exact terms are confirmed per vacancy.

export const COUNTRIES = [
  {
    slug: "bulgaria",
    code: "BG",
    flag: "🇧🇬",
    photo: "/countries/bulgaria.jpg",
    credit: { author: "Elena.laps", license: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Alexander_Nevsky_Cathedral_in_Sofia,_Bulgaria.jpg" },
    en: {
      name: "Bulgaria",
      where: "in Bulgaria",
      badge: "€750–€1,700",
      tagline: "EU country with steady demand in construction, transport, and farming.",
      perks: ["Official employment", "Housing often provided", "EU work permit"],
      overview:
        "Bulgaria is one of our most active destinations. Employers here hire for construction sites, farms, logistics, and repair workshops, and many positions come with free accommodation and meals. Work is official, with a contract and a work permit issued before you travel.",
      facts: { salary: "€750 – €1,700 / month", visa: "Work permit + type D visa", housing: "Often free from the employer", language: "Usually not required" },
      jobs: ["Construction workers: tilers, painters, plasterers", "CE-category truck drivers", "Heavy-equipment mechanics", "Farm workers (livestock and crops)", "Locksmiths and technical staff", "Hotel and resort staff in summer"],
      requirements: ["Age 18+ and in good health", "Experience in the trade for skilled roles", "International passport valid for the whole contract", "Responsible attitude and readiness to work"],
      documents: ["International passport", "Photos to visa standard", "Diploma or work-experience proof (for skilled roles)", "Driving licence, tachograph card, and Code 95 (for drivers)", "Medical certificate and police clearance if the employer asks"],
    },
    ru: {
      name: "Болгария",
      where: "в Болгарии",
      badge: "€750–€1 700",
      tagline: "Страна ЕС со стабильным спросом в строительстве, транспорте и сельском хозяйстве.",
      perks: ["Официальное трудоустройство", "Часто бесплатное жильё", "Разрешение на работу в ЕС"],
      overview:
        "Болгария — одно из наших самых активных направлений. Работодатели набирают людей на стройки, фермы, в логистику и ремонтные мастерские; на многих вакансиях жильё и питание бесплатные. Работа официальная: договор и разрешение на работу оформляются до выезда.",
      facts: { salary: "€750 – €1 700 / мес.", visa: "Разрешение на работу + виза D", housing: "Часто бесплатно от работодателя", language: "Обычно не требуется" },
      jobs: ["Строители: плиточники, маляры, штукатуры", "Водители категории CE", "Механики тяжёлой техники", "Работники фермы (животноводство и растениеводство)", "Слесари и технический персонал", "Персонал отелей и курортов летом"],
      requirements: ["Возраст от 18 лет, хорошее здоровье", "Опыт работы для квалифицированных вакансий", "Загранпаспорт, действующий весь срок контракта", "Ответственность и готовность работать"],
      documents: ["Загранпаспорт", "Фото по визовым требованиям", "Диплом или подтверждение опыта (для специалистов)", "Права, карта тахографа и Код 95 (для водителей)", "Медсправка и справка о несудимости, если требует работодатель"],
    },
    uz: {
      name: "Bolgariya",
      where: "Bolgariyada",
      badge: "€750–€1 700",
      tagline: "Qurilish, transport va qishloq xoʻjaligida doimiy talab boʻlgan Yevropa Ittifoqi davlati.",
      perks: ["Rasmiy ishga joylashish", "Koʻpincha bepul turar joy", "Yevropa Ittifoqida ishlash ruxsatnomasi"],
      overview:
        "Bolgariya — eng faol yoʻnalishlarimizdan biri. Ish beruvchilar qurilish, ferma, logistika va taʼmirlash ustaxonalariga ishchilar olishadi; koʻplab vakansiyalarda yashash joyi va ovqat bepul. Ish rasmiy: shartnoma va ishlash ruxsatnomasi joʻnab ketishdan oldin rasmiylashtiriladi.",
      facts: { salary: "€750 – €1 700 / oy", visa: "Ishlash ruxsatnomasi + D toifali viza", housing: "Koʻpincha ish beruvchidan bepul", language: "Odatda talab qilinmaydi" },
      jobs: ["Qurilish ishchilari: kafelchi, malyar, shpaklyovkachi", "CE toifali yuk mashinasi haydovchilari", "Ogʻir texnika mexaniklari", "Ferma ishchilari (chorvachilik va dehqonchilik)", "Slesarlar va texnik xodimlar", "Yozda mehmonxona va kurort xodimlari"],
      requirements: ["18 yoshdan katta, sogʻlom", "Malakali ishlar uchun soha boʻyicha tajriba", "Shartnoma muddati davomida amal qiladigan xorijiy pasport", "Masʼuliyat va ishlashga tayyorlik"],
      documents: ["Xorijiy pasport", "Viza talabidagi fotosurat", "Diplom yoki ish tajribasini tasdiqlovchi hujjat (mutaxassislar uchun)", "Haydovchilik guvohnomasi, taxograf kartasi va Kod 95 (haydovchilar uchun)", "Ish beruvchi soʻrasa, tibbiy maʼlumotnoma va sudlanmaganlik haqida maʼlumotnoma"],
    },
  },

  {
    slug: "montenegro",
    code: "ME",
    flag: "🇲🇪",
    photo: "/countries/montenegro.jpg",
    credit: { author: "Pudelek (Marcin Szala)", license: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Kotor_-_view_from_city_wall.jpg" },
    en: {
      name: "Montenegro",
      where: "in Montenegro",
      badge: "€1,000–€1,400",
      tagline: "Adriatic coast with fast-growing construction and infrastructure.",
      perks: ["Official employment", "Fast departure", "Construction and technical roles"],
      overview:
        "Montenegro is building fast along its Adriatic coast, so construction companies regularly need excavator operators, electricians, and monolithic-construction workers. Many of our clients have already received Montenegrin work visas; you can see them in our visa gallery.",
      facts: { salary: "€1,000 – €1,400 / month", visa: "Work and residence permit + type D visa", housing: "Arranged with the employer", language: "Usually not required" },
      jobs: ["Excavator and heavy-machinery operators", "Electricians and electrician assistants", "Monolithic construction workers", "General construction workers"],
      requirements: ["Experience in the trade (operators, electricians)", "Age 18+ and in good health", "International passport", "Discipline and teamwork"],
      documents: ["International passport", "Photos to visa standard", "Proof of qualification or experience", "Documents requested by the consulate; we prepare the full set with you"],
    },
    ru: {
      name: "Черногория",
      where: "в Черногории",
      badge: "€1 000–€1 400",
      tagline: "Адриатическое побережье с быстро растущим строительством.",
      perks: ["Официальное трудоустройство", "Быстрый выезд", "Строительные и технические вакансии"],
      overview:
        "Черногория активно строится на Адриатическом побережье, поэтому строительным компаниям постоянно нужны машинисты экскаватора, электрики и рабочие монолитного строительства. Многие наши клиенты уже получили рабочие визы в Черногорию — их можно увидеть в нашей галерее виз.",
      facts: { salary: "€1 000 – €1 400 / мес.", visa: "Разрешение на работу и проживание + виза D", housing: "По договорённости с работодателем", language: "Обычно не требуется" },
      jobs: ["Машинисты экскаватора и спецтехники", "Электрики и помощники электрика", "Рабочие монолитного строительства", "Разнорабочие на стройке"],
      requirements: ["Опыт по специальности (машинисты, электрики)", "Возраст от 18 лет, хорошее здоровье", "Загранпаспорт", "Дисциплина и умение работать в команде"],
      documents: ["Загранпаспорт", "Фото по визовым требованиям", "Подтверждение квалификации или опыта", "Документы по требованию консульства — полный пакет готовим вместе с вами"],
    },
    uz: {
      name: "Chernogoriya",
      where: "Chernogoriyada",
      badge: "€1 000–€1 400",
      tagline: "Qurilishi jadal rivojlanayotgan Adriatika sohili.",
      perks: ["Rasmiy ishga joylashish", "Tez joʻnab ketish", "Qurilish va texnik ishlar"],
      overview:
        "Chernogoriya Adriatika sohilida jadal qurilmoqda, shuning uchun qurilish kompaniyalariga ekskavatorchilar, elektriklar va monolit qurilish ishchilari doim kerak. Koʻplab mijozlarimiz Chernogoriya ish vizasini allaqachon olishgan — ularni vizalar galereyamizda koʻrishingiz mumkin.",
      facts: { salary: "€1 000 – €1 400 / oy", visa: "Ishlash va yashash ruxsatnomasi + D toifali viza", housing: "Ish beruvchi bilan kelishiladi", language: "Odatda talab qilinmaydi" },
      jobs: ["Ekskavator va maxsus texnika haydovchilari", "Elektriklar va elektrik yordamchilari", "Monolit qurilish ishchilari", "Qurilish ishchilari"],
      requirements: ["Kasb boʻyicha tajriba (haydovchilar, elektriklar)", "18 yoshdan katta, sogʻlom", "Xorijiy pasport", "Intizom va jamoada ishlay olish"],
      documents: ["Xorijiy pasport", "Viza talabidagi fotosurat", "Malaka yoki tajribani tasdiqlovchi hujjat", "Konsullik talab qiladigan hujjatlar — toʻliq paketni siz bilan birga tayyorlaymiz"],
    },
  },

  {
    slug: "germany",
    code: "DE",
    flag: "🇩🇪",
    photo: "/countries/germany.jpg",
    credit: null,
    en: {
      name: "Germany",
      where: "in Germany",
      badge: "~€2,300 gross",
      tagline: "Seasonal hospitality work with Europe's strongest wages.",
      perks: ["3 to 8 month seasons", "€12.83+ per hour", "No diploma needed"],
      overview:
        "Germany offers seasonal jobs in restaurants, hotels, and kitchens for 3 to 8 months. Pay starts from €12.83 per hour, about €2,300 gross per month. Intakes open twice a year, for spring and autumn starts. German at A2 level is required, so start preparing early.",
      facts: { salary: "≈ €2,300 gross / month", visa: "National type D visa (seasonal work)", housing: "Depends on the employer", language: "German A2 required" },
      jobs: ["Restaurant staff", "Hotel staff", "Kitchen workers and assistant cooks"],
      requirements: ["Age 18+", "German language at A2 level (mandatory)", "International passport", "No diploma required"],
      documents: ["International passport", "Photos", "Short video introducing yourself in German", "Application form and German language test", "Permits issued through the employer"],
    },
    ru: {
      name: "Германия",
      where: "в Германии",
      badge: "~€2 300 брутто",
      tagline: "Сезонная работа в сфере гостеприимства с самыми высокими зарплатами в Европе.",
      perks: ["Сезон от 3 до 8 месяцев", "От €12,83 в час", "Диплом не нужен"],
      overview:
        "Германия предлагает сезонную работу в ресторанах, отелях и на кухнях на 3–8 месяцев. Оплата от €12,83 в час, около €2 300 брутто в месяц. Набор идёт дважды в год — на весенний и осенний старт. Требуется немецкий язык уровня A2, поэтому начинайте подготовку заранее.",
      facts: { salary: "≈ €2 300 брутто / мес.", visa: "Национальная виза D (сезонная работа)", housing: "Зависит от работодателя", language: "Немецкий A2 обязателен" },
      jobs: ["Персонал ресторанов", "Персонал отелей", "Кухонные работники и помощники повара"],
      requirements: ["Возраст от 18 лет", "Немецкий язык уровня A2 (обязательно)", "Загранпаспорт", "Диплом не требуется"],
      documents: ["Загранпаспорт", "Фото", "Короткое видео-представление на немецком", "Анкета и тест по немецкому языку", "Разрешения оформляются через работодателя"],
    },
    uz: {
      name: "Germaniya",
      where: "Germaniyada",
      badge: "~€2 300 brutto",
      tagline: "Yevropadagi eng yuqori maoshli mavsumiy xizmat koʻrsatish ishlari.",
      perks: ["3 oydan 8 oygacha mavsum", "Soatiga €12,83 dan", "Diplom talab qilinmaydi"],
      overview:
        "Germaniya restoran, mehmonxona va oshxonalarda 3–8 oylik mavsumiy ish taklif qiladi. Maosh soatiga €12,83 dan, oyiga taxminan €2 300 brutto. Qabul yiliga ikki marta — bahor va kuzgi mavsumga boʻladi. Nemis tili A2 darajasida majburiy, shuning uchun tayyorgarlikni oldindan boshlang.",
      facts: { salary: "≈ €2 300 brutto / oy", visa: "Milliy D toifali viza (mavsumiy ish)", housing: "Ish beruvchiga bogʻliq", language: "Nemis tili A2 majburiy" },
      jobs: ["Restoran xodimlari", "Mehmonxona xodimlari", "Oshxona ishchilari va oshpaz yordamchilari"],
      requirements: ["18 yoshdan katta", "Nemis tili A2 darajasi (majburiy)", "Xorijiy pasport", "Diplom talab qilinmaydi"],
      documents: ["Xorijiy pasport", "Fotosurat", "Nemis tilida qisqa video-taqdimot", "Anketa va nemis tili testi", "Ruxsatnomalar ish beruvchi orqali rasmiylashtiriladi"],
    },
  },

  {
    slug: "turkey",
    code: "TR",
    flag: "🇹🇷",
    photo: "/countries/turkey.jpg",
    credit: null,
    en: {
      name: "Turkey",
      where: "in Turkey",
      badge: "$750–$1,200",
      tagline: "Resort hotels on the Antalya coast hiring for the tourist season.",
      perks: ["Hotel and resort jobs", "Close to home", "Many roles, no experience needed"],
      overview:
        "Turkey's Antalya coast is full of hotels and resorts that hire extra staff for the tourist season. Jobs range from cooks and waiters to reception and housekeeping. It is close to Uzbekistan, and many roles welcome workers without previous experience.",
      facts: { salary: "$750 – $1,200 / month", visa: "Work permit arranged by the employer", housing: "Often provided by hotels", language: "Basic Russian or English helps" },
      jobs: ["Cooks and assistant cooks", "Waiters", "Receptionists", "Housekeeping staff", "Dishwashers", "Groundskeepers"],
      requirements: ["Age 18+", "International passport", "Neat appearance and service attitude", "Reception roles: basic English or Russian"],
      documents: ["International passport", "Photos", "CV or short work history", "Documents for the work permit, prepared with your consultant"],
    },
    ru: {
      name: "Турция",
      where: "в Турции",
      badge: "$750–$1 200",
      tagline: "Курортные отели Антальи набирают персонал на туристический сезон.",
      perks: ["Работа в отелях и курортах", "Близко к дому", "Много вакансий без опыта"],
      overview:
        "Побережье Антальи — это сотни отелей и курортов, которым на туристический сезон нужен дополнительный персонал: от поваров и официантов до ресепшена и горничных. Турция близко к Узбекистану, а на многие вакансии берут без опыта.",
      facts: { salary: "$750 – $1 200 / мес.", visa: "Разрешение на работу оформляет работодатель", housing: "Часто предоставляет отель", language: "Помогает базовый русский или английский" },
      jobs: ["Повара и помощники повара", "Официанты", "Администраторы ресепшена", "Горничные", "Посудомойщики", "Работники по уходу за территорией"],
      requirements: ["Возраст от 18 лет", "Загранпаспорт", "Опрятный вид и клиентоориентированность", "Для ресепшена: базовый английский или русский"],
      documents: ["Загранпаспорт", "Фото", "Резюме или краткая трудовая история", "Документы для разрешения на работу — готовим вместе с консультантом"],
    },
    uz: {
      name: "Turkiya",
      where: "Turkiyada",
      badge: "$750–$1 200",
      tagline: "Antalya sohilidagi kurort mehmonxonalari turistik mavsumga xodim olmoqda.",
      perks: ["Mehmonxona va kurortlarda ish", "Uyga yaqin", "Tajribasiz ham koʻp ish oʻrinlari"],
      overview:
        "Antalya sohilida yuzlab mehmonxona va kurortlar bor, ularga turistik mavsumda qoʻshimcha xodimlar kerak: oshpaz va ofitsiantdan tortib resepshn va xona tozalovchilargacha. Turkiya Oʻzbekistonga yaqin, koʻp vakansiyalarga tajribasiz ham olinadi.",
      facts: { salary: "$750 – $1 200 / oy", visa: "Ishlash ruxsatnomasini ish beruvchi rasmiylashtiradi", housing: "Koʻpincha mehmonxona taqdim etadi", language: "Rus yoki ingliz tilini ozgina bilish foydali" },
      jobs: ["Oshpaz va oshpaz yordamchilari", "Ofitsiantlar", "Resepshn xodimlari", "Xona tozalovchilar", "Idish yuvuvchilar", "Hudud tozalovchilar"],
      requirements: ["18 yoshdan katta", "Xorijiy pasport", "Ozoda koʻrinish va xizmatga moyillik", "Resepshn uchun: ingliz yoki rus tilini boshlangʻich darajada bilish"],
      documents: ["Xorijiy pasport", "Fotosurat", "Rezyume yoki qisqa ish tarixi", "Ishlash ruxsatnomasi uchun hujjatlar — maslahatchi bilan birga tayyorlanadi"],
    },
  },

  {
    slug: "croatia",
    code: "HR",
    flag: "🇭🇷",
    photo: "/countries/croatia.jpg",
    credit: null,
    en: {
      name: "Croatia",
      where: "in Croatia",
      badge: "€1,100–€1,500",
      tagline: "EU and Schengen country with jobs in construction and tourism.",
      perks: ["EU and Schengen country", "Official employment", "Construction and tourism"],
      overview:
        "Croatia is an EU and Schengen member with a large tourism sector and ongoing construction projects along the coast. Employers hire for construction and seasonal tourism, with official contracts and work permits arranged before departure.",
      facts: { salary: "€1,100 – €1,500 / month", visa: "Work and stay permit + type D visa", housing: "Often arranged by the employer", language: "Usually not required" },
      jobs: ["Construction workers", "Hotel and restaurant staff", "Kitchen workers", "Seasonal tourism staff"],
      requirements: ["Age 18+ and in good health", "Experience for skilled construction roles", "International passport", "Readiness for seasonal schedules"],
      documents: ["International passport", "Photos to visa standard", "Proof of qualification or experience (for skilled roles)", "Medical certificate and police clearance if requested"],
    },
    ru: {
      name: "Хорватия",
      where: "в Хорватии",
      badge: "€1 100–€1 500",
      tagline: "Страна ЕС и Шенгена с работой в строительстве и туризме.",
      perks: ["Страна ЕС и Шенгена", "Официальное трудоустройство", "Строительство и туризм"],
      overview:
        "Хорватия — член ЕС и Шенгенской зоны с развитым туризмом и активным строительством на побережье. Работодатели набирают людей в строительство и на сезонную работу в туризме; договор и разрешение на работу оформляются до выезда.",
      facts: { salary: "€1 100 – €1 500 / мес.", visa: "Разрешение на работу и проживание + виза D", housing: "Часто организует работодатель", language: "Обычно не требуется" },
      jobs: ["Строительные рабочие", "Персонал отелей и ресторанов", "Кухонные работники", "Сезонный персонал в туризме"],
      requirements: ["Возраст от 18 лет, хорошее здоровье", "Опыт для квалифицированных строительных вакансий", "Загранпаспорт", "Готовность к сезонному графику"],
      documents: ["Загранпаспорт", "Фото по визовым требованиям", "Подтверждение квалификации или опыта (для специалистов)", "Медсправка и справка о несудимости по запросу"],
    },
    uz: {
      name: "Xorvatiya",
      where: "Xorvatiyada",
      badge: "€1 100–€1 500",
      tagline: "Qurilish va turizmda ish beradigan Yevropa Ittifoqi va Shengen davlati.",
      perks: ["Yevropa Ittifoqi va Shengen davlati", "Rasmiy ishga joylashish", "Qurilish va turizm"],
      overview:
        "Xorvatiya — turizmi rivojlangan, sohilida faol qurilish ketayotgan Yevropa Ittifoqi va Shengen hududi aʼzosi. Ish beruvchilar qurilish va mavsumiy turizm ishlariga xodim olishadi; shartnoma va ishlash ruxsatnomasi joʻnab ketishdan oldin rasmiylashtiriladi.",
      facts: { salary: "€1 100 – €1 500 / oy", visa: "Ishlash va yashash ruxsatnomasi + D toifali viza", housing: "Koʻpincha ish beruvchi tashkil qiladi", language: "Odatda talab qilinmaydi" },
      jobs: ["Qurilish ishchilari", "Mehmonxona va restoran xodimlari", "Oshxona ishchilari", "Turizmdagi mavsumiy xodimlar"],
      requirements: ["18 yoshdan katta, sogʻlom", "Malakali qurilish ishlari uchun tajriba", "Xorijiy pasport", "Mavsumiy ish grafigiga tayyorlik"],
      documents: ["Xorijiy pasport", "Viza talabidagi fotosurat", "Malaka yoki tajribani tasdiqlovchi hujjat (mutaxassislar uchun)", "Soʻralsa, tibbiy maʼlumotnoma va sudlanmaganlik haqida maʼlumotnoma"],
    },
  },
];

export const countryBySlug = (slug) => COUNTRIES.find((c) => c.slug === slug);

// Country names for the employer-only languages. Detailed country pages are written for workers,
// so in Bulgarian, Montenegrin and Japanese they show the English text with these local names.
const LOCAL_NAMES = {
  bg: { BG: ["България", "в България"], ME: ["Черна гора", "в Черна гора"], DE: ["Германия", "в Германия"], TR: ["Турция", "в Турция"], HR: ["Хърватия", "в Хърватия"] },
  me: { BG: ["Bugarska", "u Bugarskoj"], ME: ["Crna Gora", "u Crnoj Gori"], DE: ["Njemačka", "u Njemačkoj"], TR: ["Turska", "u Turskoj"], HR: ["Hrvatska", "u Hrvatskoj"] },
  ja: { BG: ["ブルガリア", "ブルガリアで"], ME: ["モンテネグロ", "モンテネグロで"], DE: ["ドイツ", "ドイツで"], TR: ["トルコ", "トルコで"], HR: ["クロアチア", "クロアチアで"] },
};

// Full country text in `lang`, falling back to English with the local name.
export function countryText(country, lang) {
  if (country[lang]) return country[lang];
  const local = LOCAL_NAMES[lang]?.[country.code];
  return local ? { ...country.en, name: local[0], where: local[1] } : country.en;
}

export const countryName = (code, lang) => {
  const c = COUNTRIES.find((x) => x.code === code);
  return c ? countryText(c, lang).name : code;
};

// Labels for the country page and country cards (worker-facing: en/ru/uz; others fall back to en).
export const countryUi = {
  en: {
    eyebrow: "DESTINATIONS", title: "Countries We Send Workers To", readMore: "Read more →", all: "All countries →",
    workIn: (w) => `Work ${w}`, back: "← All countries",
    facts: { salary: "Salary", visa: "Visa", housing: "Housing", language: "Language" },
    jobs: "Popular jobs", requirements: "Requirements", documents: "Documents you'll need",
    process: "How we get you there", vacancies: (w) => `Open vacancies ${w}`, noVacancies: (w) => `No open vacancies ${w} right now. Leave a request and we'll contact you when one opens.`,
    ctaTitle: (w) => `Ready to work ${w}?`, ctaText: "Get a free consultation. We'll check your profile and match you to current vacancies.", apply: "Apply for free →",
    salaryNote: "Ranges come from our recent vacancies; exact terms are confirmed for each job.",
    photo: "Photo",
  },
  ru: {
    eyebrow: "НАПРАВЛЕНИЯ", title: "Страны, куда мы отправляем", readMore: "Подробнее →", all: "Все страны →",
    workIn: (w) => `Работа ${w}`, back: "← Все страны",
    facts: { salary: "Зарплата", visa: "Виза", housing: "Жильё", language: "Язык" },
    jobs: "Популярные вакансии", requirements: "Требования", documents: "Необходимые документы",
    process: "Как мы помогаем уехать", vacancies: (w) => `Открытые вакансии ${w}`, noVacancies: (w) => `Сейчас нет открытых вакансий ${w}. Оставьте заявку — мы свяжемся, когда появится подходящая.`,
    ctaTitle: (w) => `Готовы работать ${w}?`, ctaText: "Получите бесплатную консультацию. Мы оценим ваш профиль и подберём актуальные вакансии.", apply: "Подать заявку бесплатно →",
    salaryNote: "Диапазоны взяты из наших недавних вакансий; точные условия подтверждаются для каждой вакансии.",
    photo: "Фото",
  },
  uz: {
    eyebrow: "YOʻNALISHLAR", title: "Biz ishchi yuboradigan davlatlar", readMore: "Batafsil →", all: "Barcha davlatlar →",
    workIn: (w) => `${w} ish`, back: "← Barcha davlatlar",
    facts: { salary: "Maosh", visa: "Viza", housing: "Turar joy", language: "Til" },
    jobs: "Ommabop kasblar", requirements: "Talablar", documents: "Kerakli hujjatlar",
    process: "Sizni qanday joʻnatamiz", vacancies: (w) => `${w}gi ochiq vakansiyalar`, noVacancies: (w) => `Hozircha ${w} ochiq vakansiya yoʻq. Ariza qoldiring — mos ish chiqqanda siz bilan bogʻlanamiz.`,
    ctaTitle: (w) => `${w} ishlashga tayyormisiz?`, ctaText: "Bepul maslahat oling. Profilingizni koʻrib chiqib, hozirgi vakansiyalardan mosini tanlaymiz.", apply: "Bepul ariza berish →",
    salaryNote: "Maosh oraliqlari soʻnggi vakansiyalarimizdan olingan; aniq shartlar har bir ish uchun tasdiqlanadi.",
    photo: "Foto",
  },
};
