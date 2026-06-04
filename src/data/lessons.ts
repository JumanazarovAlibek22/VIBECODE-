export interface Lesson {
  id: number;
  module: number;
  moduleTitle: string;
  title: string;
  shortDescription: string;
  content: string;
  aiPrompt: string;
  codeSnippet: string;
  codeLanguage: string;
  assignment: string;
  difficulty: 'Boshlang\'ich' | 'O\'rta' | 'Mukammal';
  duration: string; // e.g., "15 daqiqa"
  videoUrl?: string; // YouTube embed URL
}

export const lessonsData: Lesson[] = [
  // Modul 1: AI-Powered Web Foundations (1-6)
  {
    id: 1,
    module: 1,
    moduleTitle: "AI-Powered Web Foundations",
    title: "AI Vibecoding nima va uning ekotizimi",
    shortDescription: "Vibecoding tushunchasi, zamonaviy AI assistentlar (Cursor, Windsurf, Copilot) bilan tanishuv va ishlash tamoyillari.",
    content: `AI Vibecoding - bu dasturchi sifatida kod yozish jarayonini sun'iy intellektga topshirib, faqat jarayonni boshqarish, arxitektura qurish va natijalarni tekshirish (Vibing) orqali dastur yaratish uslubidir.

Ushbu darsda biz quyidagilarni o'rganamiz:
1. **AI coding tool-lar**: Cursor, Windsurf, GitHub Copilot.
2. **Tab-completion** va **Agentic mode**: Dasturni tahlil qilib, o'zi mustaqil xatolarni to'g'rilaydigan agentlar bilan ishlash.
3. **Vibecoder mentaliteti**: Kod sintaksisini yodlashdan muammoni hal qilish mantig'iga o'tish.`,
    aiPrompt: "Men yangi boshlovchiman. Menga Cursor editorida AI-dan foydalanib HTML sahifa yaratish uchun eng yaxshi system prompt yozib ber.",
    codeSnippet: `// Sun'iy intellekt yordamida loyiha yaratish jarayoni:
// 1. Cursor editorini ochasiz (Ctrl + K yoki Ctrl + L)
// 2. Loyiha maqsadini yozasiz: "Create a glassmorphic user profile card"
// 3. AI sizga HTML va CSS kodlarini yozib beradi.`,
    codeLanguage: "javascript",
    assignment: "Cursor yoki Windsurf editorini o'rnating va AI chatga 'Salom, men bugun Vibecoding darsini boshladim!' deb yozing.",
    difficulty: "Boshlang'ich",
    duration: "15 daqiqa"
  },
  {
    id: 2,
    module: 1,
    moduleTitle: "AI-Powered Web Foundations",
    title: "Dasturchilar uchun Prompt Engineering asoslari",
    shortDescription: "AI-dan eng to'g'ri va sifatli kodni olish uchun promptlarni tuzish: Context, Role, Constraints.",
    content: `Prompt Engineering - AI-dan istalgan natijani olish san'atidir. Dasturlashda noto'g'ri prompt xato kodga olib keladi.

Sifatli prompt elementlari:
1. **Role (Rol)**: AI-ga kim sifatida ishlashni aytish (masalan: "Sen Senior React Developer-san").
2. **Context (Kontekst)**: Loyihaning maqsadi va ishlatilayotgan texnologiyalar.
3. **Constraints (Cheklovlar)**: "Faqat vanilla CSS ishlating, Tailwind ishlatmang" kabi taqiqlar.
4. **Few-Shot Prompting**: AI-ga misollar orqali tushuntirish.`,
    aiPrompt: "Sen professional UI/UX muhandisisan. Menga Tailwind CSS va HTML yordamida yaratilgan, animatsiyali Mobile Navbar komponenti kodini yozib ber. Faqat toza HTML va klasslardan foydalan. Javascript ishlatma.",
    codeSnippet: `<!-- Prompt misoli natijasi: Modern Glassmorphic Navbar -->
<nav class="fixed bottom-4 left-1/2 -translate-x-1/2 w-11/12 max-w-md bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl px-6 py-4 flex justify-between items-center shadow-lg">
  <a href="#" class="text-white hover:text-indigo-400 transition-colors">Bosh sahifa</a>
  <a href="#" class="text-white hover:text-indigo-400 transition-colors">Kurslar</a>
  <a href="#" class="text-white hover:text-indigo-400 transition-colors">Profil</a>
</nav>`,
    codeLanguage: "html",
    assignment: "O'zingiz uchun biror veb-sahifa g'oyasini tanlang va uning dizaynini AI-ga tushuntirish uchun Role, Context va Constraints qismlaridan iborat prompt yozing.",
    difficulty: "Boshlang'ich",
    duration: "20 daqiqa"
  },
  {
    id: 3,
    module: 1,
    moduleTitle: "AI-Powered Web Foundations",
    title: "HTML5 & Semantic Web: AI yordamida struktura qurish",
    shortDescription: "Semantik HTML teglari va ularning SEO hamda accessibility uchun ahamiyati. AI bilan to'g'ri struktura loyihalash.",
    content: `Semantik HTML - bu veb-sahifadagi ma'lumotlarni qidiruv tizimlari (SEO) va yordamchi texnologiyalar (ekran o'qigichlar) uchun tushunarli qilishdir.

Asosiy semantik teglar:
- \`<header>\`, \`<nav>\`, \`<main>\`, \`<article>\`, \`<section>\`, \`<aside>\`, \`<footer\>\`.

AI-dan foydalanib semantik struktura qurishda u har doim standart \`div\`-lardan foydalanishga moyil bo'ladi. Shuning uchun promptda semantik teglarni talab qilish zarur.`,
    aiPrompt: "Menga o'quv platformasi maqolalar sahifasi uchun SEO-optimizatsiya qilingan, to'liq semantik HTML5 maketini yaratib ber. <article>, <section>, <aside> teglarini ishlating.",
    codeSnippet: `<main class="container mx-auto px-4 py-8">
  <article class="prose lg:prose-xl">
    <header>
      <h1>AI yordamida Frontend loyihalash</h1>
      <p class="text-sm text-gray-500">Nashr etilgan sana: 2026-yil 3-iyun</p>
    </header>
    <section>
      <h2>Kirish</h2>
      <p>Sun'iy intellekt rivojlanishi dasturchilarga misli ko'rilmagan tezlik taqdim etmoqda...</p>
    </section>
  </article>
</main>`,
    codeLanguage: "html",
    assignment: "AI yordamida o'zingizning shaxsiy blog sahifangiz uchun semantik HTML kodini generatsiya qiling va tekshiring.",
    difficulty: "Boshlang'ich",
    duration: "25 daqiqa"
  },
  {
    id: 4,
    module: 1,
    moduleTitle: "AI-Powered Web Foundations",
    title: "CSS3 va Zamonaviy Layoutlar (Flexbox & Grid via AI)",
    shortDescription: "Elementlarni sahifada to'g'ri joylashtirish. Flexbox va CSS Grid texnologiyalarini AI orqali vizuallashtirish.",
    content: `Zamonaviy veb maketlar Flexbox va Grid yordamida yaratiladi.
- **Flexbox**: Bir o'lchamli joylashtirish (qator yoki ustun bo'ylab).
- **CSS Grid**: Ikki o'lchamli joylashtirish (qator va ustunlar kesishmasida murakkab to'rlar).

AI yordamida elementlarni o'rtaga joylashtirish (\`display: flex; justify-content: center; align-items: center;\`) kabi standart uslublarni tezda yozish mumkin.`,
    aiPrompt: "Menga CSS Grid yordamida 3 ta ustunli responsive kurs kartalari to'rini (grid layout) yaratib ber. Mobil qurilmada 1 ta ustun bo'lsin. Chiroyli CSS klasslaridan foydalan.",
    codeSnippet: `/* CSS Grid Maketi */
.grid-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  padding: 1rem;
}
.grid-item {
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
}`,
    codeLanguage: "css",
    assignment: "CSS Grid va Flexbox-dan foydalanib, 4 ta elementdan iborat chiroyli xizmatlar (Services) ro'yxatini yarating.",
    difficulty: "Boshlang'ich",
    duration: "30 daqiqa"
  },
  {
    id: 5,
    module: 1,
    moduleTitle: "AI-Powered Web Foundations",
    title: "Tailwind CSS Integratsiyasi va Utility-First workflow",
    shortDescription: "Tailwind CSS tizimi, konfiguratsiyasi va AI yordamida Tailwind loyihalarini juda tez stilizatsiya qilish sirlari.",
    content: `Tailwind CSS - bu klasslarga asoslangan CSS freymvorki. U dasturchiga HTML-dan chiqmasdan turib chiroyli dizaynlar qilish imkonini beradi.

Nima uchun Tailwind AI uchun juda mos?
Sun'iy intellekt alohida CSS fayllar yaratib, ularni bir-biriga ulashdan ko'ra, bevosita HTML teglari ichida klasslarni yozishni juda yaxshi ko'radi. Bu xatoliklar ehtimolini kamaytiradi.`,
    aiPrompt: "Menga Tailwind CSS yordamida to'q rangli (dark mode) shaxsiy portfolio sahifasining Hero bo'limini yozib ber. Violet gradient fon, neon animatsiyalar va chiroyli tugma bo'lsin.",
    codeSnippet: `<!-- Tailwind Hero Section -->
<div class="min-h-screen bg-slate-950 flex items-center justify-center px-4">
  <div class="text-center max-w-2xl">
    <h1 class="text-5xl font-extrabold bg-gradient-to-r from-violet-400 via-fuchsia-500 to-indigo-500 bg-clip-text text-transparent">
      Kelajak Frontend Dasturlash platformasi
    </h1>
    <p class="mt-6 text-slate-400 text-lg">AI va eng ilg'or texnologiyalar bilan tez va samarali kod yozishni o'rganing.</p>
    <button class="mt-8 px-8 py-3 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:scale-105 transition-transform">
      Boshlash
    </button>
  </div>
</div>`,
    codeLanguage: "html",
    assignment: "Tailwind CSS yordamida shaxsiy login formasi komponentini yarating va unga hover effekti qo'shing.",
    difficulty: "Boshlang'ich",
    duration: "25 daqiqa"
  },
  {
    id: 6,
    module: 1,
    moduleTitle: "AI-Powered Web Foundations",
    title: "Interaktiv UI Dizayn & Micro-interactions",
    shortDescription: "Foydalanuvchi tajribasini yaxshilovchi kichik animatsiyalar, hover effektlari va AI bilan UI-ni jonlantirish.",
    content: `Micro-interactions - bu foydalanuvchining biror amaliga (masalan tugmaga bosganda yoki sichqonchani olib kelganda) veb-saytning kichik vizual javobidir.

Ular quyidagilarni o'z ichiga oladi:
- Tugmalarning bosinganda kichrayishi (\`active:scale-95\`).
- Elementlar ustiga sichqoncha borganda yorishishi.
- Yuklanish indicatorlari (spinners).`,
    aiPrompt: "Menga Tailwind yordamida shunday tugma (button) yaratib berki, sichqoncha borganda atrofi neon nur sochsin, bosinganda biroz kichrayib qaytsin (micro-interactions).",
    codeSnippet: `<button class="relative px-6 py-3 bg-indigo-600 text-white rounded-lg transition-all duration-300 transform active:scale-95 hover:bg-indigo-700 hover:shadow-[0_0_15px_#4f46e5]">
  Silliq Tugma
</button>`,
    codeLanguage: "html",
    assignment: "Kurs kartasi komponentiga shunday hover effekti beringki, u sichqoncha borganda 5px tepaga ko'tarilsin va soyasi kattalashsin.",
    difficulty: "Boshlang'ich",
    duration: "20 daqiqa"
  },

  // Modul 2: Modern JavaScript & DOM Manipulation (7-12)
  {
    id: 7,
    module: 2,
    moduleTitle: "Modern JavaScript & DOM",
    title: "JavaScript ES6+ Asoslari va AI Code Generation",
    shortDescription: "Zamonaviy JS xususiyatlari: arrow functions, destructuring, spread/rest operatorlari va AI yordamida funksiyalar yozish.",
    content: `ES6 (ECMAScript 2015) va undan keyingi versiyalar JavaScript dasturlash tilini tubdan yangiladi.

Asosiy xususiyatlar:
1. \`const\` va \`let\` o'zgaruvchilari.
2. Arrow functions (\`const add = (a, b) => a + b;\`).
3. Destructuring (Massiv va obyektlarni qisqa yozuvda bo'lish).
4. Template literals (\`Salom \${name}\`).`,
    aiPrompt: "JavaScript-da massiv ichidagi obyektlarni saralovchi (sort) va ma'lum shart bo'yicha filter qiluvchi utility funksiyalarni ES6 sintaksisida yozib ber.",
    codeSnippet: `// ES6+ massiv filterlash va saralash
const courses = [
  { id: 1, title: 'React Kursi', price: 100 },
  { id: 2, title: 'Vue Kursi', price: 80 }
];

const getCheapCourses = (list, maxPrice) => 
  list.filter(item => item.price <= maxPrice)
      .sort((a, b) => a.price - b.price);

console.log(getCheapCourses(courses, 90));`,
    codeLanguage: "javascript",
    assignment: "AI yordamida massivdagi faqat juft sonlarni topuvchi va ularni kvadratga oshiruvchi JavaScript funksiyasini yozing.",
    difficulty: "Boshlang'ich",
    duration: "20 daqiqa"
  },
  {
    id: 8,
    module: 2,
    moduleTitle: "Modern JavaScript & DOM",
    title: "DOM Manipulyatsiyasi va Eventlar bilan ishlash",
    shortDescription: "HTML sahifani JavaScript orqali boshqarish. AI yordamida dinamik kontent yaratish va event listener-larni o'rnatish.",
    content: `DOM (Document Object Model) - HTML sahifani JS orqali boshqarish imkonini beradi.

Biz quyidagilarni ko'rib chiqamiz:
- Elementlarni tanlash (\`document.querySelector\`).
- Element yaratish va joylash (\`document.createElement\`).
- Eventlarni tinglash (\`addEventListener('click', ...)\`).`,
    aiPrompt: "JavaScript va DOM yordamida dinamik To-Do list ilovasini yaratish uchun kod yoz. Foydalanuvchi yangi vazifa kirita olsin, uni o'chira olsin va o'chirilganda chiroyli effekt bo'lsin.",
    codeSnippet: `// Elementlarni tanlash va hodisa ulash
const button = document.querySelector('#btn');
const container = document.querySelector('#list');

button.addEventListener('click', () => {
  const newItem = document.createElement('li');
  newItem.textContent = 'Yangi dars yuklandi';
  newItem.className = 'p-2 bg-indigo-900/50 rounded mt-2';
  container.appendChild(newItem);
});`,
    codeLanguage: "javascript",
    assignment: "Sahifadagi tugmaga bosilganda butun sahifaning fon rangini tasodifiy (random RGB) rangga o'zgartiradigan JS kodini yozing.",
    difficulty: "O'rta",
    duration: "30 daqiqa"
  },
  {
    id: 9,
    module: 2,
    moduleTitle: "Modern JavaScript & DOM",
    title: "Asinxron JavaScript, Fetch API & JSON",
    shortDescription: "Tarmoq so'rovlari bilan ishlash. Promise, async/await va AI yordamida mock API integratsiyasi.",
    content: `Veb-ilovalarning aksariyati ma'lumotlarni serverdan oladi. JavaScript-da bu asinxron tarzda amalga oshiriladi.

1. **Promises**: Kelajakda bajarilishi kutilayotgan operatsiya.
2. **Async/Await**: Sinxron ko'rinishda asinxron kod yozish usuli.
3. **Fetch API**: Serverga HTTP so'rovlar yuborish.`,
    aiPrompt: "Menga JavaScript-da JSONPlaceholder bepul API-dan foydalanib foydalanuvchilar (users) ro'yxatini yuklovchi va konsolga chiqaruvchi async/await funksiyasini yozib ber. Xatoliklarni try/catch orqali tutgin.",
    codeSnippet: `// Asinxron API so'rov yuborish
async function fetchUsers() {
  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    if (!response.ok) throw new Error("Tarmoq xatosi!");
    const users = await response.json();
    return users;
  } catch (error) {
    console.error("Xatolik yuz berdi:", error);
  }
}`,
    codeLanguage: "javascript",
    assignment: "AI-dan foydalanib ob-havo API-siga so'rov yuboradigan va ob-havo ma'lumotini konsolga chiqaradigan funksiya yozing.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },
  {
    id: 10,
    module: 2,
    moduleTitle: "Modern JavaScript & DOM",
    title: "Vanilla JS-da State Management kontseptsiyasi",
    shortDescription: "Frameworklarsiz holatni (state) boshqarish. UI-ni ma'lumotlar o'zgarishiga qarab avtomatik yangilash.",
    content: `State (Holat) - bu dasturning istalgan vaqtdagi ma'lumotlar holatidir. Masalan: savatdagi mahsulotlar soni yoki joriy mavzu (dark/light).

Vanilla JS-da state-ni boshqarish uchun biz **State Observer** yoki **Reactive getter/setter**-lardan foydalanamiz. State o'zgarganda UI avtomatik qayta chizilishi kerak.`,
    aiPrompt: "Menga Vanilla JS-da yozilgan oddiy 'Shopping Cart State' namunasi kerak. Savatga mahsulot qo'shilganda jami summa va mahsulotlar soni aks etgan UI avtomatik yangilansin.",
    codeSnippet: `// Oddiy reactive state namunasi
const state = {
  cart: [],
  listeners: [],
  subscribe(fn) { this.listeners.push(fn); },
  addToCart(item) {
    this.cart.push(item);
    this.listeners.forEach(fn => fn(this.cart));
  }
};

state.subscribe(cart => {
  console.log("UI yangilandi! Jami mahsulotlar:", cart.length);
});`,
    codeLanguage: "javascript",
    assignment: "Foydalanuvchining ochgan sahifalari sonini (counter) saqlaydigan va oshiradigan Vanilla JS state-ini yarating.",
    difficulty: "O'rta",
    duration: "30 daqiqa"
  },
  {
    id: 11,
    module: 2,
    moduleTitle: "Modern JavaScript & DOM",
    title: "Xatoliklar bilan ishlash va AI yordamida Debugging",
    shortDescription: "Koddagi xatolarni topish va to'g'rilashda sun'iy intellektdan unumli foydalanish strategiyalari.",
    content: `Dasturlashda xatoliklar muqarrar. AI dasturchilar uchun ajoyib debug yordamchisi bo'la oladi.

Xatolik turlari:
1. **Syntax Error**: Sintaksis qoidalarining buzilishi.
2. **Runtime Error**: Dastur bajarilayotgan paytda yuz beradigan xato (masalan, \`undefined\`-dan xususiyat o'qish).
3. **Logical Error**: Dastur ishlaydi, lekin natija noto'g'ri bo'ladi.`,
    aiPrompt: "Menga ushbu xato kodni debug qilishga yordam ber: 'Uncaught TypeError: Cannot read properties of undefined (reading 'map')'. Kod quyidagicha: console.log(data.items.map(i => i.name))",
    codeSnippet: `// Xatolikdan himoyalanish: Optional Chaining (?.) va Fallback values
const renderList = (data) => {
  // data yoki data.items bo'lmasa xato bermasligi uchun:
  const items = data?.items || [];
  return items.map(item => item.name);
};`,
    codeLanguage: "javascript",
    assignment: "Quyidagi xato kodni AI-ga berib, xatoni toping va uni to'g'rilang: 'const x = 10; x = 20; console.log(x);'",
    difficulty: "O'rta",
    duration: "15 daqiqa"
  },
  {
    id: 12,
    module: 2,
    moduleTitle: "Modern JavaScript & DOM",
    title: "Amaliy loyiha: AI bilan birgalikda Kalkaulyator qurish",
    shortDescription: "AI yordamida interaktiv va murakkab Vanilla JS loyihani boshidan oxirigacha yaratish va optimallashtirish.",
    content: `Ushbu darsda biz oldingi 11 ta darsda o'rganilgan barcha narsalarni umumlashtiramiz va AI bilan hamkorlikda to'liq ishlaydigan ilova yaratamiz.

Biz yaratadigan loyiha: **Glassmorphic AI Prompt Calculator**.
U foydalanuvchiga loyiha hajmi va narxini hisoblash imkonini beradi.`,
    aiPrompt: "Menga HTML, CSS va toza JavaScript-da yozilgan, chiroyli dizaynli kalkulyator ilovasi kodini yozib ber. Kod tushunarli bo'lsin.",
    codeSnippet: `// Kalkulyator ishlash mantig'i namunasi
const calculateResult = (expression) => {
  try {
    return eval(expression); // Diqqat: Haqiqiy loyihada eval tavsiya etilmaydi, lekin bu yerda soddalik uchun ishlatildi.
  } catch {
    return 'Xatolik';
  }
};`,
    codeLanguage: "javascript",
    assignment: "Yaratgan kalkulyatoringizga kiritilgan qiymatlarni tozalovchi 'Clear' (C) tugmasini qo'shing.",
    difficulty: "O'rta",
    duration: "35 daqiqa"
  },

  // Modul 3: React.js & Modern Component Architecture (13-18)
  {
    id: 13,
    module: 3,
    moduleTitle: "React.js & Components",
    title: "React.js-ga kirish va Komponent asosidagi yondashuv",
    shortDescription: "React asoslari, Virtual DOM tushunchasi va AI yordamida dastlabki komponentlarni yaratish.",
    content: `React - bu foydalanuvchi interfeyslarini yaratish uchun JavaScript kutubxonasi. U sahifalarni tez yangilash uchun **Virtual DOM**-dan foydalanadi.

Asosiy g'oyasi: **Komponentlar**. Sahifa kichik, qayta ishlatilishi mumkin bo'lgan bo'laklarga bo'linadi (Card, Button, Header va h.k.).`,
    aiPrompt: "Menga React-da yozilgan va Tailwind bilan bezatilgan oddiy WelcomeCard komponentini yaratib ber. U o'ziga name va role prop-larini qabul qilsin.",
    codeSnippet: `import React from 'react';

interface WelcomeProps {
  name: string;
  role: string;
}

export const WelcomeCard: React.FC<WelcomeProps> = ({ name, role }) => {
  return (
    <div class="p-6 bg-slate-900 border border-slate-800 rounded-xl">
      <h2 class="text-xl text-white font-bold">Salom, {name}!</h2>
      <p class="text-indigo-400 mt-1">{role}</p>
    </div>
  );
};`,
    codeLanguage: "typescript",
    assignment: "Loyihangizda shaxsiy profil ma'lumotlarini ko'rsatadigan kichik React komponentini yozing.",
    difficulty: "O'rta",
    duration: "20 daqiqa"
  },
  {
    id: 14,
    module: 3,
    moduleTitle: "React.js & Components",
    title: "JSX, Props va UI Komponentlarni loyihalash",
    shortDescription: "JSX sintaksisi qoidalari, komponentlarga ma'lumot uzatish (props) va tiplashtirish (TypeScript).",
    content: `JSX - bu JavaScript ichida HTML yozish imkonini beruvchi sintaksis.
Props (Properties) - ota komponentdan bola komponentga ma'lumot o'tkazish yo'lidir. Ular faqat o'qish uchun mo'ljallangan (read-only).

TypeScript yordamida props-larning turlarini belgilab olish xatolardan himoya qiladi.`,
    aiPrompt: "React va TypeScript-da kurs kartalari ro'yxatini shakllantirish uchun TypeScript interface-i bilan jihozlangan CourseCard komponentini yozib ber.",
    codeSnippet: `interface CourseCardProps {
  title: string;
  lessonsCount: number;
  isCompleted: boolean;
}

export function CourseCard({ title, lessonsCount, isCompleted }: CourseCardProps) {
  return (
    <div class="p-4 bg-slate-900 rounded-lg">
      <h3 class="text-lg font-semibold text-white">{title}</h3>
      <p class="text-gray-400">{lessonsCount} ta dars</p>
      {isCompleted && <span class="text-green-400 text-xs">Bajarildi</span>}
    </div>
  );
}`,
    codeLanguage: "typescript",
    assignment: "CourseCard komponentiga dars qiyinchilik darajasini ko'rsatuvchi 'difficulty' prop-ini qo'shing va vizual tarzda aks ettiring.",
    difficulty: "O'rta",
    duration: "20 daqiqa"
  },
  {
    id: 15,
    module: 3,
    moduleTitle: "React.js & Components",
    title: "React Hooks: useState va useEffect sirlari",
    shortDescription: "Komponent holati (state) va yon ta'sirlarni (side-effects) boshqarish. AI yordamida ma'lumot yuklash.",
    content: `React Hooks - bu funksional komponentlarda React xususiyatlaridan (state, lifecycle) foydalanish imkonini beruvchi funksiyalardir.

- **useState**: Komponentda o'zgaruvchan holatni saqlash.
- **useEffect**: Komponent yuklanganda, o'zgarganda yoki o'chirilganda bajariladigan amallar (masalan, API-dan ma'lumot yuklash).`,
    aiPrompt: "React-da useState va useEffect yordamida, yuklanish holati (loading) va xatoliklar (error) hisobga olingan holda, API-dan ma'lumot olib beruvchi komponent yozib ber.",
    codeSnippet: `import { useState, useEffect } from 'react';

export function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then(res => res.json())
      .then(data => { setUsers(data); setLoading(false); });
  }, []);

  if (loading) return <div>Yuklanmoqda...</div>;
  return <ul>{users.map(u => <li key={u.id}>{u.name}</li>)}</ul>;
}`,
    codeLanguage: "typescript",
    assignment: "useEffect-dan foydalanib, har soniyada sekundlarni sanab turadigan oddiy taymer komponentini yarating.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },
  {
    id: 16,
    module: 3,
    moduleTitle: "React.js & Components",
    title: "React-da Formallar bilan ishlash va Validatsiya",
    shortDescription: "Controlled va Uncontrolled inputlar. AI yordamida formlarni to'g'ri tekshirish va validatsiya qilish.",
    content: `React-da formalar odatda state orqali boshqariladi (Controlled inputs). Foydalanuvchi yozayotgan har bir belgi state-ga yozilib boradi.

Murakkab formalar uchun esa validatsiya (masalan, email to'g'riligi, parol uzunligi) muhim ahamiyatga ega. AI yordamida muntazam ifodalar (Regex) va xatolik matnlarini tayyorlash juda oson.`,
    aiPrompt: "React-da Email va Parol inputlaridan iborat Login formasi yarat. Parol kamida 6 ta belgidan iborat bo'lishi kerak. Email to'g'ri formatda ekanini tekshiring va Tailwind orqali validatsiya xatolarini qizil rangda ko'rsating.",
    codeSnippet: `// Controlled input shakli
const [email, setEmail] = useState('');
const [error, setError] = useState('');

const handleSubmit = (e) => {
  e.preventDefault();
  if (!email.includes('@')) {
    setError('Email noto\'g\'ri kiritildi!');
  } else {
    setError('');
    // Yuborish mantig'i
  }
};`,
    codeLanguage: "typescript",
    assignment: "Yaratilgan formaga foydalanuvchining ismini (kamida 3 ta harf) kiritish uchun yangi input qo'shing va uni ham tekshiring.",
    difficulty: "O'rta",
    duration: "30 daqiqa"
  },
  {
    id: 17,
    module: 3,
    moduleTitle: "React.js & Components",
    title: "React Ilovalarni Stil qilish: Tailwind & Framer Motion",
    shortDescription: "Framer Motion bilan sahifadagi elementlarga silliq animatsiyalar, kirish va chiqish effektlarini berish.",
    content: `Veb-ilovalarda animatsiya nafaqat chiroy uchun, balki UX (user experience) uchun ham muhimdir.

**Framer Motion** kutubxonasi React uchun eng kuchli animatsiya vositalaridan biridir. U orqali elementlarning paydo bo'lishi (\`initial\`, \`animate\`) va hover animatsiyalarini osonlik bilan sozlaymiz.`,
    aiPrompt: "Menga React va Framer Motion yordamida sahifada sekin paydo bo'ladigan (fade-in-up) va sichqoncha borganda kattalashadigan (hover-scale) kurs kartasi komponentini yaratib ber.",
    codeSnippet: `import { motion } from 'framer-motion';

export function AnimatedCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.5 }}
      className="p-6 bg-slate-900 rounded-xl"
    >
      <h3 className="text-white">Interaktiv karta</h3>
    </motion.div>
  );
}`,
    codeLanguage: "typescript",
    assignment: "Dars ro'yxati sahifasida har bir dars kartasi ketma-ket (staggered animation) paydo bo'ladigan animatsiyani yarating.",
    difficulty: "Mukammal",
    duration: "30 daqiqa"
  },
  {
    id: 18,
    module: 3,
    moduleTitle: "React.js & Components",
    title: "Zustand yordamida Global State boshqaruvi",
    shortDescription: "Redux-dan voz kechib, eng yengil va tezkor global state management - Zustand kutubxonasini o'rganamiz.",
    content: `Zustand - bu React uchun juda sodda, tezkor va boilerplate-siz global holat boshqaruvchisidir (state manager).

U orqali:
- Foydalanuvchining tugatgan darslarini saqlash.
- Dark/Light mode holatini boshqarish.
- Foydalanuvchi profilini istalgan joydan o'qish va tahrirlash mumkin.`,
    aiPrompt: "Menga React va Zustand yordamida foydalanuvchining dars progressini saqlaydigan store yozib ber. Store-da completedLessons (tugatilgan dars ID-lari) massivi va toggleLessonCompleted funksiyasi bo'lsin.",
    codeSnippet: `import { create } from 'zustand';

interface ProgressState {
  completedLessons: number[];
  completeLesson: (id: number) => void;
}

export const useStore = create<ProgressState>((set) => ({
  completedLessons: [],
  completeLesson: (id) => set((state) => ({
    completedLessons: state.completedLessons.includes(id)
      ? state.completedLessons.filter(lId => lId !== id)
      : [...state.completedLessons, id]
  }))
}));`,
    codeLanguage: "typescript",
    assignment: "Zustand store-ga 'clearProgress' nomli yangi amal qo'shing, u barcha bajarilgan darslarni o'chirib yuborsin.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },

  // Modul 4: Advanced Frontend & AI Workflows (19-24)
  {
    id: 19,
    module: 4,
    moduleTitle: "Advanced Frontend & AI Workflows",
    title: "React-da Navigatsiya va Routing (React Router)",
    shortDescription: "Ko'p sahifali veb-ilovalar yaratish. Sahifalararo o'tishlar va dinamik router parametrlari.",
    content: `React Router yordamida biz bir sahifali ilovamizda (SPA) turli sahifalarga yo'llar (routes) ochamiz.

Asosiy tushunchalar:
- \`BrowserRouter\`, \`Routes\`, \`Route\` va \`Link\`.
- Dinamik url-lar (\`/lesson/:id\`).
- URL-dan ID parametrlarni olish uchun \`useParams\` hooki.`,
    aiPrompt: "React Router-da darslar sahifasidan darsning batafsil sahifasiga o'tuvchi dinamik yo'nalishlarni sozlash namunasini ko'rsatib ber.",
    codeSnippet: `import { BrowserRouter, Routes, Route, useParams } from 'react-router-dom';

function LessonDetail() {
  const { id } = useParams<{ id: string }>();
  return <div className="text-white">Dars raqami: {id}</div>;
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/lesson/:id" element={<LessonDetail />} />
      </Routes>
    </BrowserRouter>
  );
}`,
    codeLanguage: "typescript",
    assignment: "Platformangizga yo'nalish noto'g'ri kiritilganda chiroyli '404 - Sahifa topilmadi' sahifasini ko'rsatuvchi routerni sozlang.",
    difficulty: "O'rta",
    duration: "30 daqiqa"
  },
  {
    id: 20,
    module: 4,
    moduleTitle: "Advanced Frontend & AI Workflows",
    title: "React-da Ma'lumotlarni Cache qilish va optimallashtirish",
    shortDescription: "API so'rovlarini optimallashtirish. React Query yoki SWR kabi caching kutubxonalari tamoyillari.",
    content: `Har safar foydalanuvchi sahifaga kirganda API-ga so'rov yuborish saytni sekinlashtiradi va serverga yuklamani oshiradi.

Ma'lumotlarni keshlash (caching) orqali biz foydalanuvchiga eski ma'lumotni darhol ko'rsatamiz va fonda yangi ma'lumotlarni tekshiramiz. Bu UI-ni tezkor qiladi.`,
    aiPrompt: "React-da ma'lumotlarni cache qilish uchun sodda custom hook yoki React Query yordamida tayyorlangan fetcher yozib ber.",
    codeSnippet: `// Oddiy keshlovchi fetch tizimi (LocalStorage cache)
export function useCachedFetch<T>(url: string, key: string) {
  const [data, setData] = useState<T | null>(null);

  useEffect(() => {
    const cached = localStorage.getItem(key);
    if (cached) setData(JSON.parse(cached));

    fetch(url)
      .then(res => res.json())
      .then(result => {
        setData(result);
        localStorage.setItem(key, JSON.stringify(result));
      });
  }, [url, key]);

  return data;
}`,
    codeLanguage: "typescript",
    assignment: "Ushbu keshlovchi hook-dan foydalanib darslar ro'yxatini yuklang va sahifa yuklanish tezligini kuzating.",
    difficulty: "Mukammal",
    duration: "35 daqiqa"
  },
  {
    id: 21,
    module: 4,
    moduleTitle: "Advanced Frontend & AI Workflows",
    title: "React Performance optimization va Lazy Loading",
    shortDescription: "Sayt tezligini oshirish: React.memo, useMemo, useCallback va sahifalarni lazy load qilish.",
    content: `React ilovalar kattalashgani sayin sekinlasha boshlaydi. Buning oldini olish uchun bir nechta usullar mavjud:

1. **Lazy Loading**: Sahifaga kerak bo'lgandagina o'sha kodni yuklash (\`React.lazy\` va \`Suspense\`).
2. **React.memo**: Komponent prop-lari o'zgarmasa uni qayta chizishdan saqlash.
3. **useMemo**: Og'ir hisob-kitoblarni keshda saqlash.`,
    aiPrompt: "React-da React.lazy va Suspense yordamida Dashboard sahifasini sekinlashtirmasdan lazy load qilish kodini yozib ber. Yuklanayotganda loading skeleton ko'rinsin.",
    codeSnippet: `import { lazy, Suspense } from 'react';

const HeavyDashboard = lazy(() => import('./Dashboard'));

export function App() {
  return (
    <Suspense fallback={<div className="animate-pulse bg-slate-800 h-96 w-full rounded"></div>}>
      <HeavyDashboard />
    </Suspense>
  );
}`,
    codeLanguage: "typescript",
    assignment: "Platformadagi barcha yirik sahifalarni (Dashboard, Lessons, CourseMap) lazy loading rejimiga o'tkazing.",
    difficulty: "Mukammal",
    duration: "25 daqiqa"
  },
  {
    id: 22,
    module: 4,
    moduleTitle: "Advanced Frontend & AI Workflows",
    title: "AI-Powered Unit Testing va Vitest",
    shortDescription: "React komponentlarini testlash. AI yordamida test ssenariylarini tezda yozish.",
    content: `Testlar yozish - loyiha sifatini kafolatlaydi. Vitest va React Testing Library zamonaviy testlash vositalaridir.

AI-ga komponentni berib, uning barcha chekka holatlari (edge cases) uchun test yozishni so'rash orqali biz katta vaqt tejaymiz.`,
    aiPrompt: "Menga React va Vitest-da yozilgan tugma (Button) komponenti uchun unit test namunasini yozib ber. Tugma bosilganda onClick funksiyasi chaqirilganini tekshirsin.",
    codeSnippet: `// Vitest test namunasi
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MyButton } from './MyButton';

describe('MyButton', () => {
  it('bosilganda funktsiyani chaqiradi', () => {
    const handleClick = vi.fn();
    render(<MyButton onClick={handleClick}>Bosing</MyButton>);
    fireEvent.click(screen.getByText('Bosing'));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });
});`,
    codeLanguage: "typescript",
    assignment: "Yozgan 'WelcomeCard' komponentingiz unga berilgan ism (name) va rolni to'g'ri ekranga chiqarayotganini tekshiradigan test yozing.",
    difficulty: "Mukammal",
    duration: "30 daqiqa"
  },
  {
    id: 23,
    module: 4,
    moduleTitle: "Advanced Frontend & AI Workflows",
    title: "AI yordamida Kod Refactoring va Patternlar",
    shortDescription: "Kod strukturasini yaxshilash, ortiqcha kodlarni qisqartirish va toza arxitekturani AI bilan qurish.",
    content: `Refactoring - bu kodning tashqi ishlash tartibini o'zgartirmasdan, uning ichki tuzilishini yaxshilash va tozalashdir.

AI refactoringda quyidagilar bo'yicha yordam beradi:
- Nested shartlarni qisqartirish.
- Katta komponentlarni kichikroq funksiyalarga bo'lish.
- Kod takrorlanishini (DRY) yo'qotish.`,
    aiPrompt: "Menga quyidagi kodni tozalab (refactor) va React Custom Hook ko'rinishiga o'tkazib ber: [Katta API chaqiruvchi va state saqlovchi kod kiritiladi].",
    codeSnippet: `// Custom hook yordamida kodni tozalash (Chalkashlikni kamaytirish)
export function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);
  const toggle = () => setValue(v => !v);
  return [value, toggle] as const;
}`,
    codeLanguage: "typescript",
    assignment: "Dars sahifasidagi scroll holatini aniqlaydigan va dars o'qilayotganini belgilaydigan custom hook yarating.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },
  {
    id: 24,
    module: 4,
    moduleTitle: "Advanced Frontend & AI Workflows",
    title: "Git, GitHub va AI-assisted CI/CD Workflows",
    shortDescription: "Loyihani versiyalash, GitHub Actions bilan ishlash va AI yordamida commit xabarlarini to'g'ri shakllantirish.",
    content: `Git versiya boshqaruv tizimi va GitHub jamoaviy ishlash muhitidir.

AI-dan quyidagi holatlarda foydalanamiz:
- Chiroyli commit xabarlari yozish.
- Murakkab git komandalarini so'rash (masalan, rebasing yoki stashing).
- GitHub Actions yaml fayllarini yaratish.`,
    aiPrompt: "Menga loyihani avtomatik quradigan (build) va testlarni ishga tushiradigan GitHub Actions workflow config (yml) faylini yaratib ber.",
    codeSnippet: `# .github/workflows/ci.yml
name: CI
on: [push, pull_request]
jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Install & Test
        run: |
          npm ci
          npm run build
          npm test`,
    codeLanguage: "yaml",
    assignment: "Loyihangiz uchun bugungi qilgan ishlaringizni jamlab, Conventional Commits standarti bo'yicha git commit xabarini yozing.",
    difficulty: "O'rta",
    duration: "20 daqiqa"
  },

  // Modul 5: Project Building & AI Integration (25-30)
  {
    id: 25,
    module: 5,
    moduleTitle: "AI Loyihalar & Deployment",
    title: "AI Prompt Generator va Dinamik Prompt Sozlovchi",
    shortDescription: "Veb-ilovamizda foydalanuvchilar uchun qulay AI prompt generator interfeysini loyihalash va uni boshqarish.",
    content: `Ushbu darsda biz foydalanuvchi tanlagan mavzusi, dasturlash tili va muammosiga qarab eng mukammal promptni shakllantirib beradigan **Dynamic Prompt Generator** interfeysini qurishni o'rganamiz.

Foydalanuvchi shakllangan promptni bitta bosish bilan nusxalashi (copy to clipboard) mumkin bo'ladi.`,
    aiPrompt: "Menga React-da foydalanuvchi til, texnologiya va vazifa turini tanlasa, tayyor prompt shakllantiruvchi Prompt Generator komponenti andozasini yozib ber.",
    codeSnippet: `// Prompt generator funksiyasi namunasi
const generatePrompt = (lang: string, type: string) => {
  return \`Sen professional \${lang} muhandisisan. Menga \${type} uchun eng toza, optimallashtirilgan va TypeScript tiplari bilan yozilgan kod namunasini taqdim et.\`;
};`,
    codeLanguage: "typescript",
    assignment: "Yaratiladigan prompt generatoriga qiyinchilik darajasi (boshlang'ich, professional) bo'yicha filter qo'shing.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },
  {
    id: 26,
    module: 5,
    moduleTitle: "AI Loyihalar & Deployment",
    title: "AI API Integratsiyasi: Haqiqiy API bilan ishlash asoslari",
    shortDescription: "Gemini API yoki OpenAI API-lariga so'rov yuborish, API kalitlarini xavfsiz saqlash (environment variables).",
    content: `Veb-ilovalarda haqiqiy sun'iy intellektdan foydalanish uchun biz API-lardan foydalanamiz.

- **Environment variables**: API kalitlarni hech qachon github-ga yuklamaslik, ularni \`.env\` faylida saqlash.
- **Backend Proxy**: Kalitlar brauzerda ko'rinib qolmasligi uchun so'rovlarni o'z serverimiz orqali yuborish.`,
    aiPrompt: "Menga Node.js (Express) da yozilgan, Gemini API-ga so'rov yuboruvchi va kalitni .env-dan oluvchi server kodi namunasini taqdim et.",
    codeSnippet: `// Express serverida Gemini API chaqiruvi
import express from 'express';
import { GoogleGenAI } from '@google/genai';

const app = express();
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

app.post('/api/chat', async (req, res) => {
  const { prompt } = req.body;
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash',
    contents: prompt
  });
  res.json({ text: response.text });
});`,
    codeLanguage: "typescript",
    assignment: "Gemini API uchun tekin API kalitini oling va loyiha papkasida `.env.example` faylini yarating.",
    difficulty: "Mukammal",
    duration: "30 daqiqa"
  },
  {
    id: 27,
    module: 5,
    moduleTitle: "AI Loyihalar & Deployment",
    title: "AI Code Debugger va Tushuntiruvchi Komponent",
    shortDescription: "Foydalanuvchi kiritgan kodni tahlil qilib, xatolarni ko'rsatib, tuzatilgan kodni qaytaruvchi interfaol vosita yaratish.",
    content: `Platformamizda foydalanuvchilar o'zlarining xato kodlarini kiritib, AI yordamida xatolarini tahlil qilishlari mumkin bo'lgan **AI Debugger** interfeysini yaratamiz.

Foydalanuvchi kodni kiritadi, "Debug" tugmasini bosadi va tizim unga visual tarzda xatolik tahlilini hamda to'g'rilangan kodni ko'rsatadi.`,
    aiPrompt: "Menga foydalanuvchi kiritgan noto'g'ri kodni tahlil qiladigan va uni chiroyli diff ko'rinishida ko'rsatadigan AI simulyatori interfeysini yozib ber.",
    codeSnippet: `// Mock debugging tahlil funksiyasi
const analyzeCode = (code: string) => {
  if (code.includes('const') && code.includes('=')) {
    return {
      status: 'success',
      feedback: "Kodingiz sintaktik jihatdan to'g'ri ko'rinadi. Yaxshi ish!",
      fixedCode: code
    };
  }
  return {
    status: 'warning',
    feedback: "O'zgaruvchi e'lon qilishda xatolik aniqlandi. let yoki const kalit so'zlarini ishlating.",
    fixedCode: 'const result = ' + code
  };
};`,
    codeLanguage: "typescript",
    assignment: "Debugger interfeysiga kirish kodi bo'sh bo'lganida 'Iltimos, kod kiriting' degan validatsiya xabarini chiqaradigan qism qo'shing.",
    difficulty: "O'rta",
    duration: "30 daqiqa"
  },
  {
    id: 28,
    module: 5,
    moduleTitle: "AI Loyihalar & Deployment",
    title: "Live UI Generation: AI bilan Komponentlar yasash",
    shortDescription: "Prompt yozib, uni darhol ishlaydigan HTML/CSS komponentga aylantiruvchi live demo interfeys yaratish.",
    content: `Bu dars platformaning eng qiziqarli qismi bo'ladi. Biz **Live UI Builder** yaratamiz.
Foydalanuvchi tugmalar stilini yoki kora rangini promptda yozadi (masalan: "Red neon button"), va dastur uni darhol render qilib, natijani jonli namoyish etadi (Live Preview).`,
    aiPrompt: "React-da foydalanuvchi yozgan Tailwind CSS va HTML kodini xavfsiz tarzda render qila oladigan (iframe yoki dangerouslySetInnerHTML orqali) Live Sandbox komponentini yaratib ber.",
    codeSnippet: `// Xavfsiz dinamik HTML render qilish
export function Sandbox({ htmlCode }: { htmlCode: string }) {
  return (
    <div 
      className="p-4 border border-dashed border-slate-700 rounded-lg min-h-[100px] flex items-center justify-center bg-slate-900"
      dangerouslySetInnerHTML={{ __html: htmlCode }}
    />
  );
}`,
    codeLanguage: "typescript",
    assignment: "AI Component Builder interfeysini sinab ko'ring va prompt kiritilganda unga mos HTML-ni tanlaydigan funksiyani yozing.",
    difficulty: "Mukammal",
    duration: "40 daqiqa"
  },
  {
    id: 29,
    module: 5,
    moduleTitle: "AI Loyihalar & Deployment",
    title: "Veb-ilovalarni Serverga joylash (Vercel va Netlify)",
    shortDescription: "Tayyor bo'lgan platformani butun dunyoga ko'rsatish uchun uni Vercel orqali bepul deployment qilish.",
    content: `Loyiha yakunlangach, uni serverga joylashtirish (deploy) kerak.
- **Vercel**: React va Next.js ilovalari uchun eng tez va qulay xizmat. GitHub repozitoriyangizni ulaysiz va har bir push qilganingizda loyiha avtomatik yangilanadi.

Ushbu darsda \`vercel.json\` faylini sozlash va ekotizim bilan ishlashni ko'rib chiqamiz.`,
    aiPrompt: "Menga Vite React loyihasini Vercel-ga joylashtirganda Router yo'nalishlari (routes) to'g'ri ishlashi uchun vercel.json konfiguratsiyasini yozib ber.",
    codeSnippet: `{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}`,
    codeLanguage: "json",
    assignment: "GitHub-da yangi repozitoriya oching, loyihangizni unga yuklang va Vercel-da bepul hisob ochib loyihangizni bog'lang.",
    difficulty: "O'rta",
    duration: "20 daqiqa"
  },
  {
    id: 30,
    module: 5,
    moduleTitle: "AI Loyihalar & Deployment",
    title: "Yakuniy Bitiruv Ishi (Capstone Project)",
    shortDescription: "Butun kurs davomida o'rganilgan darslar va AI vositalaridan foydalanib to'liq SaaS Dashboard ilovasini yakunlash.",
    content: `Tabriklaymiz! Siz 30 darslik marafonning yakuniy nuqtasiga yetib keldingiz.

Yakuniy dars bitiruv ishiga bag'ishlanadi. Siz o'zingiz tanlagan va AI yordamida to'liq shakllantirgan murakkab ilovani (masalan, ushbu o'quv platformasining shaxsiy versiyasini) jamoaga va mijozlarga taqdim etasiz.
Sizga muvaffaqiyatlar tilaymiz!`,
    aiPrompt: "Dasturchilar uchun o'z portfoliolarini yanada jozibador ko'rsatish uchun qanday capstone loyihalarni tavsiya etasan? 3 ta eng kuchli g'oyani yozib ber.",
    codeSnippet: `// Bitiruvchi sertifikati generatsiyasi yoki tabrik xabari
const congrats = (name: string) => {
  return \`Tabriklaymiz, \${name}! Siz kursni professional darajada tamomladingiz!\`;
};`,
    codeLanguage: "typescript",
    assignment: "Butun o'quv platformasi darslarini 'Bajarildi' deb belgilab chiqing va 100% progress natijasini Dashboard-da ko'ring!",
    difficulty: "Mukammal",
    duration: "60 daqiqa"
  },

  // Modul 6: Advanced Performance & Web3/AI Integrations (31-40)
  {
    id: 31,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "AI yordamida loyiha tuzilmasini (Architecture) to'g'ri qurish",
    shortDescription: "Katta masshtabli (scalable) React loyihalar uchun papkalar strukturasi, FSD (Feature-Sliced Design) asoslari.",
    content: "Loyiha kattalashgani sari papkalar va fayllar tartibsizligi boshlanadi. FSD yordamida biz har bir imkoniyatni (feature) o'ziga xos modul sifatida quramiz.\n\nUshbu darsda biz AI-ga loyihaning umumiy vizionini berib, biz uchun to'g'ri papkalar arxitekturasini yozib berishni so'raymiz.",
    aiPrompt: "Men kengayuvchan (scalable) React + Vite loyiha quryapman. Menga FSD (Feature-Sliced Design) arxitekturasi asosida to'g'ri papkalar tuzilishini yaratib ber va nima uchun bunday ajratilganligini tushuntir.",
    codeSnippet: `// Terminal buyruqlari bilan arxitekturani yaratish (AI ssenariysi)
// src/
// ├── app/       # Dasturning kirish nuqtasi, global state va routerlar
// ├── pages/     # Har bir sahifa
// ├── widgets/   # Mustaqil katta bloklar (masalan: Header, Sidebar)
// ├── features/  # Biznes mantiqqa ega bo'lgan amallar (masalan: LoginForm, AddToCart)
// ├── entities/  # Ma'lumotlarni saqlash, modellar
// └── shared/    # Qayta ishlatiluvchi kichik qismlar (Button, Input, UI kit)`,
    codeLanguage: "bash",
    assignment: "Hozirgi loyihangizdagi components papkasini ko'rib chiqing va kattaroq qismlarni (Navbar, Footer) widgets papkasiga ko'chiring.",
    difficulty: "O'rta",
    duration: "20 daqiqa"
  },
  {
    id: 32,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Context API va Provider Pattern",
    shortDescription: "Murakkab state-larni faqat kerakli qismlarga uzatish. Prop-drilling muammosi va uning Context API bilan yechimi.",
    content: "Komponentlar orasida ma'lumot uzatish (props) chuqurlashganda \"Prop Drilling\" yuzaga keladi.\n\nContext API bu muammoni hal qilib, istalgan chuqurlikdagi komponentga to'g'ridan-to'g'ri ma'lumot yetkazish imkonini beradi.",
    aiPrompt: "React-da foydalanuvchi ma'lumotlari va tizimga kirish holatini butun ilova bo'ylab uzatuvchi AuthProvider komponentini va useContext custom hookini yozib ber.",
    codeSnippet: `import { createContext, useContext, useState } from 'react';

const AuthContext = createContext<any>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<{name: string} | null>(null);
  
  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);`,
    codeLanguage: "typescript",
    assignment: "ThemeContext yarating va dasturning barcha qismlari dark/light ma'lumotini shundan oladigan qiling.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },
  {
    id: 33,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Custom Hooks bilan biznes mantiqni ajratish",
    shortDescription: "Komponentning ichki mantiqiy qismlarini (fetching, event listeners) yagona Hook ko'rinishida guruhlash.",
    content: "Komponentlar ichidagi kod juda ko'payib ketganda, faqat UI ni qoldirib, mantiqni alohida funksiyalarga ajratish kerak. Bular React-da \"Custom Hooks\" deyiladi.",
    aiPrompt: "Menga React-da oyna o'lchamlarini (width va height) doimiy ravishda qaytarib turuvchi, hamda resize eventlarini avtomat tozalovchi useWindowSize hookini yozib ber.",
    codeSnippet: `import { useState, useEffect } from 'react';

export function useWindowSize() {
  const [size, setSize] = useState({ width: window.innerWidth, height: window.innerHeight });

  useEffect(() => {
    const handleResize = () => setSize({ width: window.innerWidth, height: window.innerHeight });
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return size;
}`,
    codeLanguage: "typescript",
    assignment: "Foydalanuvchining ma'lumotlarini LocalStorage'ga yozadigan va o'qiydigan useLocalStorage hookini yozing.",
    difficulty: "Mukammal",
    duration: "30 daqiqa"
  },
  {
    id: 34,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Web Workers bilan ishlash (Fonda og'ir hisob-kitoblar)",
    shortDescription: "Brauzerni qotirib qo'ymaslik uchun og'ir vazifalarni Web Worker orqali parallel fonda bajarish.",
    content: "JavaScript bitta oqimli (single-threaded) tildir. Agar biz murakkab matematik hisob-kitoblarni qilsak, UI qotib qoladi.\n\nWeb Workerlar bu masalani yechib, kodni alohida oqimda bajarish imkonini beradi.",
    aiPrompt: "React ilovamda fibonacci sonlarini hisoblash kabi og'ir jarayon bor. Uni asosiy UIni qotirib qo'ymasligi uchun qanday qilib Web Workerga o'tkazish mumkin? Menga toza kod na'munasini yozib ber.",
    codeSnippet: `// worker.js
self.onmessage = function(e) {
  const n = e.data;
  const fib = (n) => (n <= 1 ? n : fib(n - 1) + fib(n - 2));
  self.postMessage(fib(n));
};

// Component.tsx
const worker = new Worker('worker.js');
worker.postMessage(40);
worker.onmessage = (e) => {
  console.log("Natija keldi:", e.data);
};`,
    codeLanguage: "javascript",
    assignment: "Web worker yordamida 1 dan 100,000 gacha bo'lgan sonlar yig'indisini hisoblang va natijani ekranga chiqaring.",
    difficulty: "Mukammal",
    duration: "35 daqiqa"
  },
  {
    id: 35,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Server-Side Rendering (SSR) & Next.js ga tayyorgarlik",
    shortDescription: "SPA (Single Page Application) ning SEO dagi muammolari va ularni hal qilish uchun SSR yondashuvi.",
    content: "Odatda React ilovalar brauzerda yuklanadi (Client-side rendering). Bu Google qidiruv botlari sahifani ko'ra olmasligiga (SEO yomonlashuviga) olib kelishi mumkin.\n\nBuni oldini olish uchun HTML serverda generatsiya qilinadi (SSR). Buning uchun React olamida Next.js juda mashhur.",
    aiPrompt: "Vite React (CSR) va Next.js (SSR) ning farqini sodda dasturchi tilida, aniq misollar va afzalliklari bilan jadval ko'rinishida tasvirlab ber.",
    codeSnippet: `// Next.js da SSR namunasi
export async function getServerSideProps() {
  const res = await fetch('https://api.github.com/repos/vercel/next.js');
  const repo = await res.json();
  // Serverdan sahifa yuklanguncha tayyor keladi
  return { props: { repo } };
}

export default function Page({ repo }) {
  return <div>{repo.stargazers_count} ta yulduz!</div>;
}`,
    codeLanguage: "javascript",
    assignment: "SEO nima ekanligini va nima uchun Next.js SEO uchun muhimligini AI-dan so'rab konspekt qilib oling.",
    difficulty: "O'rta",
    duration: "20 daqiqa"
  },
  {
    id: 36,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "React hook form va Zod yordamida kompleks formalar",
    shortDescription: "Formlarni boshqarishning zamonaviy, tez va tiplar bilan xavfsiz (type-safe) usuli.",
    content: "Oddiy formalar uchun React'ning o'zi yetarli. Biroq 20 ta maydon (field) va murakkab validatsiyalar kerak bo'lganda biz maxsus kutubxonalarga murojaat qilamiz.\n\nReact Hook Form re-renderlarni kamaytirsa, Zod ma'lumot turini kafolatlaydi.",
    aiPrompt: "Menga React Hook Form va Zod integratsiyasidan foydalanib, foydalanuvchini ro'yxatdan o'tkazish formasi (ism, email, parol) yaratib ber. Parol kamida 8 ta belgidan iborat ekanini Zod orqali tekshir.",
    codeSnippet: `import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  email: z.string().email({ message: "Noto'g'ri email" }),
  password: z.string().min(8, { message: "Parol juda qisqa" }),
});

export function Form() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  return (
    <form onSubmit={handleSubmit((data) => console.log(data))}>
      <input {...register("email")} placeholder="Email" />
      <p>{errors.email?.message}</p>
      <input type="submit" />
    </form>
  );
}`,
    codeLanguage: "typescript",
    assignment: "Zod schemasiga 'passwordConfirm' maydonini qo'shing va u 'password' bilan mos kelishini tekshiring.",
    difficulty: "Mukammal",
    duration: "30 daqiqa"
  },
  {
    id: 37,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Redux Toolkit (RTK) qachon kerak?",
    shortDescription: "Zustand dan murakkabroq arxitektura talab qilinganda Redux qanday ishlashi tushunchasi.",
    content: "Biz kichik loyihalar uchun Zustand'ni afzal ko'ramiz. Ammo katta jamoalar ishtirok etadigan Enterprise loyihalarda state yanada qat'iy va nazoratli bo'lishi kerak.\n\nRedux Toolkit (RTK) bu vazifani a'lo darajada bajaradi, u action, reducer va middleware larni tartibga soladi.",
    aiPrompt: "Menga Redux Toolkit (RTK) yordamida oddiy hisoblagich (Counter) slice'ni yaratib ber va uni komponentda qanday chaqirish kerakligini ko'rsat.",
    codeSnippet: `import { createSlice, configureStore } from '@reduxjs/toolkit';

const counterSlice = createSlice({
  name: 'counter',
  initialState: { value: 0 },
  reducers: {
    increment: state => { state.value += 1; }
  }
});

export const { increment } = counterSlice.actions;
export const store = configureStore({ reducer: { counter: counterSlice.reducer } });`,
    codeLanguage: "typescript",
    assignment: "RTK ga qarzni qo'shuvchi va qarzni to'lovchi action lar kiriting (increment va decrement kabi).",
    difficulty: "Mukammal",
    duration: "35 daqiqa"
  },
  {
    id: 38,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Ovozlarni Aniqlash va AI Text-to-Speech",
    shortDescription: "Brauzer ichki Speech Recognition API yordamida gapirilgan matnni o'qib olish.",
    content: "Ovozli interfeyslar foydalanuvchilarga matn yozmasdan ilovani boshqarish imkonini beradi.\n\nUshbu darsda biz ovozni matnga aylantirib uni AI-ga yuboramiz va qaytgan javobni matn shaklida yoki ovozli qilib eshittiramiz.",
    aiPrompt: "Menga Web Speech API yordamida foydalanuvchining mikrofondan aytgan gaplarini yozib oluvchi va React state'iga saqlovchi komponent yaratib ber.",
    codeSnippet: `const startListening = () => {
  const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
  recognition.lang = 'uz-UZ';
  
  recognition.onresult = (event) => {
    const transcript = event.results[0][0].transcript;
    setTranscript(transcript);
  };
  
  recognition.start();
};`,
    codeLanguage: "javascript",
    assignment: "Ovozli API dan qaytgan matn 'qizil' degan so'zni o'z ichiga olsa, sahifa fonini qizil rangga o'zgartiradigan kod yozing.",
    difficulty: "O'rta",
    duration: "25 daqiqa"
  },
  {
    id: 39,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Xavfsizlik (Security): XSS, CSRF va CORS tushunchalari",
    shortDescription: "Veb ilovani hakerlar xujumidan himoya qilish asoslari.",
    content: "Zamonaviy veb ilovalar turli xil zaifliklarga duch kelishi mumkin:\n\n1. XSS (Cross-Site Scripting) - zararli JS kodning ilovada bajarilishi.\n2. CSRF - foydalanuvchi orqali ixtiyorsiz so'rov yuborish.\n3. CORS muammosi - ruxsat etilmagan domenlardan API larga ulanishning oldini olish.",
    aiPrompt: "Men React ilovamda dangerouslySetInnerHTML ishlatmoqchiman. Buni qanday qilib XSS hujumlaridan himoyalangan (masalan DOMPurify kutubxonasi yordamida) xavfsiz holda bajarishim mumkin?",
    codeSnippet: `import DOMPurify from 'dompurify';

export function SafeHtml({ dirtyHtml }) {
  // Html dagi JavaScript scriptlarini va zararli taglarni o'chirib tashlaydi
  const cleanHtml = DOMPurify.sanitize(dirtyHtml);
  
  return <div dangerouslySetInnerHTML={{ __html: cleanHtml }} />;
}`,
    codeLanguage: "typescript",
    assignment: "Saytingizda 'Zararli kodni tekshirish' moduli quring va unga <script>alert('Hacked!')</script> kiritsangiz bu kod ishlamasligini ta'minlang.",
    difficulty: "Mukammal",
    duration: "30 daqiqa"
  },
  {
    id: 40,
    module: 6,
    moduleTitle: "Advanced Performance & AI Integrations",
    title: "Portfolioni shakllantirish: AI Rezyume va Interview ga tayyorgarlik",
    shortDescription: "AI vositalaridan foydalanib o'z portfoliomizni qanday taqdim etish va texnik intervyudan o'tish sirlari.",
    content: "O'rganilgan darslar yakunida sizning bilimlaringiz kuchli portfel orqali aks etishi muhim.\n\nAI sizning GitHub loyihalaringizni ko'rib chiqib, ularning ta'rifini zo'r shakllantirib bera oladi. Va albatta AI yordamida React texnik suhbatlariga (mock interview) tayyorlanish jarayoni tushuntiriladi.",
    aiPrompt: "Men Frontend + AI dasturchisi ishiga topshirmoqchiman. Men uchun texnik suhbat oluvchi (Interviewer) vazifasini bajar. Menga React, State Management va AI integratsiyasi haqida amaliy savollar ber va javoblarimni bahola.",
    codeSnippet: `// Intervyuga tayyorlanish ssenariysi
- GitHub Profilingizda loyihalaringiz README.md fayli mukammal ekanligiga ishonch hosil qiling.
- Loyihaning Live Demo silsilasini Vercel orqali qo'shish majburiydir.
- Kod sifatini ko'rsatuvchi tests papkasini ochiq qoldiring.`,
    codeLanguage: "markdown",
    assignment: "Shaxsiy Rezyumeyingiz loyihasi ta'rifini AI yordamida tayyorlang va PDF formatida chiqarib oling. Omad tilaymiz!",
    difficulty: "O'rta",
    duration: "40 daqiqa"
  }
];
