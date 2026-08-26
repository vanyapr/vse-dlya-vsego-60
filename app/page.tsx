'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const techniques = [
  'Место на сайте платное', 'Шрифт занимает место', 'Единицы тоже занимают место',
  'Цвет должен работать', 'Текст не отвлекает от дизайна', 'Мобильная версия — почтовая марка',
  'Technology first', 'JS bundle внушает уважение', 'Загрузка должна быть видна',
  'Курсор — инструмент конверсии', 'Метрики улучшаем управлением', 'По любому чиху — refresh',
  'Кнопка «Назад» — уязвимость', 'Навигация развивает интеллект', 'Пагинация на NumPad',
  'Иконки понятнее слов', 'Все кнопки — «Подробнее»', 'Поиск поддерживает диалог',
  'Форма проверяет серьёзность', 'Обратный отсчёт', 'Ошибка сохраняет интригу',
  'Картинки нельзя сжимать', 'В карточке много не пишем', 'Видео начинается само',
  'Модалки — второй сайт', 'Консультант — член семьи', 'Консультант издаёт звук',
  'Cookie уважают любой выбор', 'Скачайте приложение', 'Анимация показывает цену',
  'Кэширование — враг', 'Шрифты раньше текста', 'Цена раскрывается постепенно',
  'Цена только по запросу', 'Безопасная короткая сессия', 'Автозаполнение запрещено',
  'Селект должен быть свой', 'Нельзя копировать', 'Ссылки непредсказуемы',
  'URL ничего не означает', 'Важное — по hover', 'Скроллбар спрятан',
  'Все ошибки успешны', '404 должна наказывать', 'Макеты никому не показываем',
  'Аналитика доказывает успех', 'Lighthouse проходим правильно', 'Accessibility — в отчёте',
  'Геолокация раньше сайта', 'Телефон меняется', 'Телефон картинкой',
  'Наличие не буквально', 'Популярность знает лучше', 'Фильтры живые',
  'Фильтры не в URL', 'Infinite scroll бесконечен', 'Lazy load ленивый',
  'Печатать весь сайт', 'Отмена требует осознанности', 'Ничего не тестируем',
];

const products = [
  ['ТЕРМОБЛОК «ПРЕМИУМ»', 'от 1 990 ₽', '🔥', 'В НАЛИЧИИ*'],
  ['НАНО-ШУРУП 3000', 'ЦЕНА ПО ЗАПРОСУ', '⚙️', 'В НАЛИЧИИ*'],
  ['УМНЫЙ УТЕПЛИТЕЛЬ', '4 870 ₽*', '🏠', 'В НАЛИЧИИ*'],
  ['КВАНТОВЫЙ ДЮБЕЛЬ', 'от 380 ₽', '🧬', 'В НАЛИЧИИ*'],
  ['СИНЕРГИЧНЫЙ КИРПИЧ', '7 340 ₽*', '🧱', 'В НАЛИЧИИ*'],
  ['ГВОЗДЬ BUSINESS', 'ЦЕНА ПО ЗАПРОСУ', '📈', 'В НАЛИЧИИ*'],
  ['СТРАТЕГИЧЕСКАЯ ПЕНА', 'от 2 990 ₽', '🫧', 'В НАЛИЧИИ*'],
  ['ЭКО-САМОРЕЗ PRO', '9 180 ₽*', '🌱', 'В НАЛИЧИИ*'],
  ['ДОСКА DIGITAL', 'ЦЕНА ПО ЗАПРОСУ', '🚀', 'В НАЛИЧИИ*'],
];

const cities = ['Москва', 'Санкт-Петербург', 'Архангельск', 'Верхний Уфалей', 'Нижние Серги', 'Усть-Кут', 'Йошкар-Ола', 'Петропавловск-Камчатский', 'Северо-Курильск', 'ещё 731 город'];
const phoneNumbers = ['+7 495 123-45-67', '+7 495 987-65-43', '+7 499 000-13-37', '+7 800 555-35-35'];

function mmss(seconds: number) {
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

type ChatMessage = {
  from: 'bot' | 'user';
  text: string;
};

export default function Home() {
  const [booting, setBooting] = useState(true);
  const [modal, setModal] = useState('geo');
  const [cookieVisible, setCookieVisible] = useState(true);
  const [chatOpen, setChatOpen] = useState(true);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { from: 'bot', text: 'Здравствуйте! Чем я могу вам помочь?' },
  ]);
  const [chatUnread, setChatUnread] = useState(0);
  const [chatClosedCount, setChatClosedCount] = useState(0);
  const [chatLauncherStage, setChatLauncherStage] = useState(0);
  const [chatTyping, setChatTyping] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatSoundWarning, setChatSoundWarning] = useState(false);
  const [refreshing, setRefreshing] = useState('');
  const [filters, setFilters] = useState({ size: '', color: '', heat: '' });
  const [cityOpen, setCityOpen] = useState(false);
  const [city, setCity] = useState('Выберите из 740 городов');
  const [searchResult, setSearchResult] = useState('');
  const [cart, setCart] = useState(0);
  const [reserve, setReserve] = useState(0);
  const [phoneIndex, setPhoneIndex] = useState(0);
  const [page, setPage] = useState(1);
  const [reverseScroll, setReverseScroll] = useState(false);
  const [batch, setBatch] = useState(1);
  const [toast, setToast] = useState('');
  const [cancelStep, setCancelStep] = useState(0);
  const [cancelReason, setCancelReason] = useState('');
  const [formError, setFormError] = useState('');
  const chatOpenRef = useRef(true);
  const chatClosedCountRef = useRef(0);
  const chatTimers = useRef<number[]>([]);
  const chatBehaviorSeen = useRef(new Set<string>());
  const audioContext = useRef<AudioContext | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setBooting(false), 1250);
    const video = window.setTimeout(() => setModal((current) => current || 'video'), 8000);
    return () => { window.clearTimeout(timer); window.clearTimeout(video); };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setPhoneIndex((value) => (value + 1) % phoneNumbers.length), 1200);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!cart || reserve <= 0) return;
    const timer = window.setInterval(() => setReserve((value) => Math.max(0, value - 10)), 1000);
    return () => window.clearInterval(timer);
  }, [cart, reserve]);

  useEffect(() => {
    window.history.pushState({ captured: true }, '', window.location.href);
    const trapBack = () => {
      window.history.pushState({ captured: true }, '', window.location.href);
      setToast('КНОПКА «НАЗАД» ВРЕМЕННО НЕДОСТУПНА');
    };
    window.addEventListener('popstate', trapBack);
    return () => window.removeEventListener('popstate', trapBack);
  }, []);

  useEffect(() => {
    const numpad = (event: KeyboardEvent) => {
      if (event.code === 'Numpad6') setPage((value) => value + 1);
      if (event.code === 'Numpad4') setPage((value) => Math.max(1, value - 1));
      if (event.code === 'Numpad8') setPage((value) => value + 10);
      if (event.code === 'Numpad2') setPage((value) => Math.max(1, value - 10));
    };
    window.addEventListener('keydown', numpad);
    return () => window.removeEventListener('keydown', numpad);
  }, []);

  useEffect(() => {
    const reverse = (event: WheelEvent) => {
      if (!reverseScroll) return;
      event.preventDefault();
      window.scrollBy({ top: -event.deltaY * 1.4 });
    };
    window.addEventListener('wheel', reverse, { passive: false });
    return () => window.removeEventListener('wheel', reverse);
  }, [reverseScroll]);

  useEffect(() => {
    const endless = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 450;
      if (nearBottom) setBatch((value) => Math.min(5, value + 1));
    };
    window.addEventListener('scroll', endless);
    return () => window.removeEventListener('scroll', endless);
  }, []);

  const ding = () => {
    try {
      const context = audioContext.current ?? new AudioContext();
      audioContext.current = context;
      if (context.state === 'suspended') {
        setChatSoundWarning(true);
        void context.resume().catch(() => setChatSoundWarning(true));
      }
      const oscillator = context.createOscillator();
      const gain = context.createGain();
      oscillator.type = 'sawtooth';
      oscillator.frequency.setValueAtTime(2200, context.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(240, context.currentTime + 0.38);
      gain.gain.setValueAtTime(0.035, context.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, context.currentTime + 0.38);
      oscillator.connect(gain).connect(context.destination);
      oscillator.start();
      oscillator.stop(context.currentTime + 0.4);
    } catch {
      setChatSoundWarning(true);
    }
  };

  const scheduleChat = (callback: () => void, delay: number) => {
    chatTimers.current.push(window.setTimeout(callback, delay));
  };

  const receiveChat = (text: string, reopen = false) => {
    setChatMessages((messages) => [...messages, { from: 'bot', text }]);
    if (reopen) {
      chatOpenRef.current = true;
      setChatOpen(true);
      setChatUnread(0);
    } else if (!chatOpenRef.current) {
      setChatUnread((value) => Math.min(99, value + 1));
    }
    ding();
  };

  const reactToBehavior = (key: string, text: string) => {
    if (chatBehaviorSeen.current.has(key)) return;
    chatBehaviorSeen.current.add(key);
    receiveChat(text);
  };

  useEffect(() => {
    chatOpenRef.current = chatOpen;
  }, [chatOpen]);

  useEffect(() => {
    const timeline: Array<[number, string]> = [
      [15000, 'Я вижу, что вы смотрите раздел «Доставка».'],
      [20000, 'Подсказать по срокам?'],
      [25000, 'Могу помочь с выбором.'],
      [30000, 'Вам удобнее здесь или по телефону?'],
      [45000, 'Консультант печатает…'],
      [65000, 'Чем могу помочь?'],
    ];
    timeline.forEach(([delay, text]) => scheduleChat(() => receiveChat(text), delay));

    const leaving = (event: MouseEvent) => {
      if (event.clientY <= 0) reactToBehavior('leaving', 'Уже уходите?');
    };
    const visibility = () => {
      ding();
      receiveChat(document.hidden ? 'Вижу, вы свернули вкладку.' : 'С возвращением! Я всё ещё рядом.');
    };
    document.addEventListener('mouseout', leaving);
    document.addEventListener('visibilitychange', visibility);
    const firstSound = window.setTimeout(() => ding(), 300);

    return () => {
      document.removeEventListener('mouseout', leaving);
      document.removeEventListener('visibilitychange', visibility);
      window.clearTimeout(firstSound);
      chatTimers.current.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  const fakeRefresh = (label: string) => {
    setRefreshing(label);
    window.setTimeout(() => setRefreshing(''), 650);
  };

  const chooseFilter = (key: 'size' | 'color' | 'heat', value: string) => {
    setFilters((current) => ({
      size: key === 'color' ? '' : current.size,
      color: key === 'size' ? '' : current.color,
      heat: key === 'heat' ? value : current.heat,
      [key]: value,
    }));
    fakeRefresh('ОБНОВЛЯЕМ ВСЁ ПРИЛОЖЕНИЕ');
  };

  const addProduct = (index: number) => {
    ding();
    if (index % 3 === 1) {
      setModal('price');
      return;
    }
    setCart((value) => value + 1);
    setReserve(0);
    setToast('ЦЕНА УТОЧНЕНА: ТЕПЕРЬ 9 180 ₽ + ДОСТАВКА');
    fakeRefresh('СИНХРОНИЗИРУЕМ КОРЗИНУ');
  };

  const closeChat = () => {
    ding();
    const nextClose = chatClosedCountRef.current + 1;
    chatClosedCountRef.current = nextClose;
    setChatClosedCount(nextClose);
    chatOpenRef.current = false;
    setChatOpen(false);
    setChatUnread(0);

    if (nextClose === 1) {
      scheduleChat(() => receiveChat('Возможно, у вас появились вопросы?', true), 5000);
      return;
    }
    if (nextClose === 2) {
      scheduleChat(() => receiveChat('Вы ещё здесь?', true), 10000);
      return;
    }

    setChatLauncherStage(0);
    scheduleChat(() => setChatLauncherStage(1), 3000);
    scheduleChat(() => setChatLauncherStage(2), 5000);
    scheduleChat(() => receiveChat('Здравствуйте! Я рядом.', false), 7000);
    scheduleChat(() => receiveChat('Подсказать?', false), 10000);
    scheduleChat(() => {
      receiveChat('Возможно, вас что-то останавливает?', false);
      setChatUnread(5);
    }, 15000);
  };

  const openChat = () => {
    ding();
    chatOpenRef.current = true;
    setChatOpen(true);
    setChatUnread(0);
  };

  const sendChat = () => {
    const value = chatInput.trim();
    if (!value) return;
    setChatMessages((messages) => [...messages, { from: 'user', text: value }]);
    setChatInput('');
    setChatTyping(true);
    ding();
    scheduleChat(() => {
      setChatTyping(false);
      const lower = value.toLowerCase();
      if (lower.includes('не пишите')) {
        receiveChat('Хорошо! Если появятся вопросы — я рядом 😊');
        scheduleChat(() => receiveChat('Всё ли у вас получилось?'), 30000);
      } else if (lower.includes('нет') || lower.includes('ничем')) {
        receiveChat('Подсказать по стоимости?');
      } else {
        receiveChat('Чем могу помочь?');
      }
    }, 10000);
  };

  const dismissSoundWarning = () => {
    setChatSoundWarning(false);
    scheduleChat(() => setChatSoundWarning(true), 3000);
  };

  const acceptCookies = () => {
    ding();
    setCookieVisible(false);
    setToast('ВАШ ВЫБОР УВАЖЁН: УСТАНОВЛЕНО 37 COOKIE');
  };

  const runSearch = (formData: FormData) => {
    const query = String(formData.get('q') || '');
    setSearchResult(query ? `«${query}» не найдено. Возможно, вы имели в виду «Промышленные ворота, Владивосток»?` : 'Пустой запрос тоже ничего не нашёл.');
    fakeRefresh('ИНДЕКСИРУЕМ ИНТЕРНЕТ');
  };

  if (booting) {
    return (
      <main className="boot-screen">
        <div className="boot-logo">ВСЁ ДЛЯ ВСЕГО</div>
        {Array.from({ length: 28 }, (_, index) => <i key={index} style={{ width: `${22 + (index * 19) % 73}%` }} />)}
        <b>ЗАГРУЖАЕМ ШРИФТЫ 18,7 / 20 МБ · НЕ ЗАКРЫВАЙТЕ ВКЛАДКУ</b>
      </main>
    );
  }

  return (
    <main className="anti-site" onCopy={(event) => { event.preventDefault(); setToast('КОПИРОВАНИЕ ЗАПРЕЩЕНО ОТДЕЛОМ БЕЗОПАСНОСТИ'); }}>
      <div className="app-strip">📱 В ПРИЛОЖЕНИИ УДОБНЕЕ <button onClick={() => setToast('ПРИЛОЖЕНИЕ ВРЕМЕННО ДОСТУПНО ТОЛЬКО НА САЙТЕ')}>СКАЧАТЬ</button></div>
      <header className="header">
        <a className="logo" href="?p=0&id=77421&ref=logo" target="_blank">ВСЁ<br />ДЛЯ ВСЕГО<span>®™</span></a>
        <nav>
          <Link href="/resheniya" target="_blank">РЕШЕНИЯ</Link><Link href="/vozmozhnosti">ВОЗМОЖНОСТИ</Link>
          <Link href="/ekspertiza" target="_blank">ЭКСПЕРТИЗА</Link><Link href="/ekosistema">ЭКОСИСТЕМА</Link>
        </nav>
        <div className="header-actions">
          <button title="Возможно, каталог">🚀</button><button title="Вероятно, профиль">☰</button><button title="Что-то важное">★</button>
        </div>
      </header>

      {cart > 0 && (
        <div className={`reserve ${reserve <= 30 ? 'urgent' : ''} ${reserve <= 10 ? 'critical' : ''}`}>
          ВАШ ЗАКАЗ ЗАРЕЗЕРВИРОВАН НА <b>{mmss(reserve)}</b> {reserve <= 30 && '• ПОТОРОПИТЕСЬ!'}
        </div>
      )}

      <section className="hero" id="top">
        <div className="sale-ribbon">ТОЛЬКО СЕГОДНЯ • СКИДКА ДО 137% • ОСТАЛОСЬ 2,7 ТОВАРА • БАННЕР №2 УЖЕ ЗДЕСЬ</div>
        <p className="eyebrow">ФЕДЕРАЛЬНАЯ ЭКОСИСТЕМА КОМПЛЕКСНЫХ РЕШЕНИЙ С 1997 ГОДА</p>
        <h1>КУПИТЕ ЧТО-НИБУДЬ<br /><i>ПРЯМО СЕЙЧАС</i></h1>
        <p className="pale">Инновационные традиции лидерства в сегменте полного цикла. Качество. Надёжность. Синергия. Индивидуальный подход для каждого корпоративного физического лица. Если предложение неясно — вот ещё немного текста.</p>
        <div className="hero-grid">
          <div className="filters">
            <b>БЫСТРЫЙ ПОДБОР</b>
            <label>Размер <span>{['100','200','300'].map((value) => <button className={filters.size === value ? 'chosen' : ''} onClick={() => chooseFilter('size', value)} key={value}>{value}</button>)}</span></label>
            <label>Нагрузка <span>{['50','100','150'].map((value) => <button className={filters.color === value ? 'chosen' : ''} onClick={() => chooseFilter('color', value)} key={value}>{value}</button>)}</span></label>
            <label>Температура <span>{['20','40','60'].map((value) => <button className={filters.heat === value ? 'chosen' : ''} onClick={() => chooseFilter('heat', value)} key={value}>{value}</button>)}</span></label>
            <button className="more" onClick={() => fakeRefresh('ПРИМЕНЯЕМ НЕСОВМЕСТИМЫЕ ФИЛЬТРЫ')}>ПОДРОБНЕЕ</button>
          </div>
          <div className="benefits"><b>ПОЧЕМУ МЫ</b><span>✓ 26 лет на рынке вчера</span><span>✓ Доставка от 0 ₽*</span><span>✓ Сертификат ISO-НАНО</span><span>✓ 8 000+ офисов в планах</span><span>✓ Цена меняется честно</span><span className="important">СРОК ДОСТАВКИ: НИКОГДА</span></div>
          <div className="qr"><div className="fake-qr">▦</div><b>НАВЕДИТЕ КАМЕРУ</b><small>чтобы открыть этот же сайт в приложении</small></div>
        </div>
        <div className="ticker"><span>★ ХИТЫ</span><span>⚡ ЛИКВИДАЦИЯ</span><span className="phone-picture" data-phone={phoneNumbers[phoneIndex]} /><span>24/7 кроме выходных</span><span>★ ХИТЫ</span></div>
      </section>

      <section className="search-zone">
        <form action={runSearch}><label>УМНЫЙ ПОИСК <input name="q" autoComplete="off" placeholder="доставка" /></label><button>🔎 ПОДРОБНЕЕ</button></form>
        {searchResult && <p>{searchResult}</p>}
        <div className="city-select">
          <button onClick={() => setCityOpen(true)}>{city} ▾</button>
          {cityOpen && <div className="city-menu">{cities.map((name) => <div key={name} onClick={() => { setCity(name); fakeRefresh('МЕНЯЕМ ГОРОД И СБРАСЫВАЕМ КОРЗИНУ'); }}>{name}</div>)}</div>}
        </div>
      </section>

      <section className="catalog" id="catalog">
        <div className="catalog-head"><div><small>/index.php?module=catalog&amp;controller=item&amp;action=list&amp;id=77421&amp;sid=aa91</small><h2>ПОПУЛЯРНОЕ СЕГОДНЯ ВЧЕРА</h2></div><button className="sort" onClick={() => fakeRefresh('ПОПУЛЯРНОСТЬ ПЕРЕСЧИТЫВАЕТСЯ')}>⇅ ПО ПОПУЛЯРНОСТИ</button></div>
        <div className="product-grid">
          {Array.from({ length: batch }, (_, group) => products.map(([name, price, icon, stock], index) => (
            <article className={`product p${index % 3}`} key={`${group}-${name}`} onMouseEnter={() => reactToBehavior(`product-${index}`, index ? 'Отличный выбор.' : 'Вижу, вам понравилась эта модель.')}>
              <div className="product-visual lazy-card"><span>{icon}</span><em>DSC_8472_FINAL_2.TIFF · 86 MB</em><div className="lazy-stage">ОЖИДАНИЕ VIEWPORT…</div></div>
              <div className="stock"><i /> {stock}</div><h3>{name} {group ? `№${group + 1}` : ''}</h3>
              <p className="hover-price">{price}</p><small>*с учётом обязательной необязательной комплектации, НДС и настроения менеджера</small>
              <button className="more" onClick={() => addProduct(index)}>ПОДРОБНЕЕ</button>
            </article>
          )))}
        </div>
        <div className="pagination-secret">СТРАНИЦА {page}. Numpad 4/6 — листать, Numpad 2/8 — прыгать по десять. Кнопок не будет.</div>
        <div className="infinite-loader">∞ ЗАГРУЖАЕМ ЕЩЁ 691 ТОВАР ∞</div>
      </section>

      <section className="lab" id="lab">
        <div className="section-title"><small>CONVERSION MANAGEMENT LAB™</small><h2>ИНТЕРАКТИВНАЯ ЛАБОРАТОРИЯ ПЛОХИХ РЕШЕНИЙ</h2></div>
        <div className="lab-grid">
          <article>
            <h3>УПРАВЛЕНИЕ МЕТРИКАМИ</h3>
            <button onClick={() => setReverseScroll((value) => !value)}>{reverseScroll ? 'ОСТАНОВИТЬ ИНВЕРСИЮ' : 'ИНВЕРТИРОВАТЬ СКРОЛЛ'}</button>
            <p>Каждая попытка прокрутки теперь считается вовлечением.</p>
          </article>
          <article>
            <h3>SESSION SECURITY</h3>
            <button onClick={() => setModal('expired')}>ОТОЙТИ НА 2 МИНУТЫ</button>
            <p>Корзина, фильтры и форма готовы исчезнуть ради вашей безопасности.</p>
          </article>
          <article>
            <h3>CORPORATE CINEMA</h3>
            <button onClick={() => { ding(); setModal('video'); }}>▶ ПОДРОБНЕЕ</button>
            <p>Автовидео с дроном, офисом и максимально корпоративной музыкой.</p>
          </article>
          <article>
            <h3>HTTP ОПТИМИЗМ</h3>
            <button onClick={() => setToast('500 INTERNAL SERVER ERROR — 200 OK')}>СЛОМАТЬ БАЗУ</button>
            <p>Любая ошибка успешно получает 200 OK и зелёную галочку.</p>
          </article>
          <article className="a11y-report">
            <h3>ACCESSIBILITY: 100*</h3>
            <div className="bad-button" onClick={() => setToast('DIV УСПЕШНО ПРИТВОРИЛСЯ КНОПКОЙ')}>div role=&quot;наверное button&quot;</div>
            <p>*по внутренней методике без клавиатуры, фокуса и контраста.</p>
          </article>
          <article>
            <h3>ПЕЧАТНАЯ ВЕРСИЯ</h3>
            <button onClick={() => window.print()}>🖨 ПЕЧАТАТЬ ВСЕ 34 СТРАНИЦЫ</button>
            <p>Баннеры, cookie, чат и чёрный фон включены в расход картриджа.</p>
          </article>
        </div>
      </section>

      <section className="serious-form">
        <div>
          <small>КВАЛИФИКАЦИЯ ЛИДА 1 ИЗ 47</small>
          <h2>ДОКАЖИТЕ, ЧТО ВЫ ДЕЙСТВИТЕЛЬНО ХОТИТЕ УЗНАТЬ ЦЕНУ</h2>
          <p>Автозаполнение отключено. Вставка телефона может привести к непредсказуемому форматированию.</p>
        </div>
        <form autoComplete="off" onFocusCapture={() => reactToBehavior('form', 'Помочь заполнить форму?')} onSubmit={(event) => { event.preventDefault(); setFormError('Что-то пошло не так. Попробуйте позже. Код: [СКРЫТ]'); }}>
          {['ФИО полностью', 'Телефон без плюса, пробелов и цифры 7', 'Email дважды', 'Дата рождения', 'Регион регистрации', 'Адрес проживания', 'Серия и номер паспорта', 'ИНН', 'СНИЛС', 'Компания', 'Должность', 'Годовой бюджет'].map((label) => <label key={label}>{label}<input required placeholder={label} autoComplete="off" /></label>)}
          <label className="wide">Почему вы достойны цены? Минимум 200 символов<textarea required minLength={200} /></label>
          <label className="tiny-check"><input type="checkbox" required /> Согласен получать звонки, письма, факсы и мысли менеджера в любое время</label>
          <div className="form-actions"><button type="submit">ПОДРОБНЕЕ</button><button type="button" onClick={() => setCancelStep(1)}>ОТМЕНА</button></div>
          {formError && <div className="mystery-error">{formError}</div>}
        </form>
      </section>

      <section className="quality" id="quality">
        <div className="section-title"><small>QUALITY ASSURANCE WITHOUT ASSURANCE</small><h2>ВСЕ 60 ПРИЁМОВ УСПЕШНО ВНЕДРЕНЫ</h2></div>
        <div className="scoreboard"><b>LIGHTHOUSE</b><span>Performance 7</span><span>Accessibility 42</span><span>Best Practices 13</span><span>SEO: ДИЗАЙН ХОРОШИЙ</span></div>
        <ol>{techniques.map((name, index) => <li key={name}><b>{String(index + 1).padStart(2, '0')}</b><span>{name}</span><i>ВНЕДРЕНО</i></li>)}</ol>
        <div className="analytics"><h3>АНАЛИТИКА ДОКАЗЫВАЕТ УСПЕХ</h3><p>Конверсия ↓ — сезонность. Отказы ↑ — нецелевая аудитория. Время на сайте ↑438% — пользователям очень интересно. Продажи ↓ — отдел продаж. Проблема у всех — локально не воспроизводится.</p></div>
      </section>

      <section className="punishment-404"><span>404</span><p>Здесь нет поиска, ссылок, рекомендаций и выхода.</p></section>
      <footer>
        <b>ВСЁ ДЛЯ ВСЕГО®</b><a href="https://d3signer.ru/blog/kak-sdelat-plohoj-dizajn-60-vrednyh-sovetov" target="_blank">ПЕРВОИСТОЧНИК ВРЕДНЫХ СОВЕТОВ</a>
        <p>Демонстрация: тяжёлые файлы, реальные трекеры, геолокация и 37 cookie симулируются — чужой трафик и данные всё-таки не казённые.</p>
      </footer>

      {chatOpen ? <aside className="chat">
        <header><b>💬 МАРИНА ОНЛАЙН</b><span>печатает всегда</span><button className="chat-close" onClick={closeChat}>×</button></header>
        <div className="chat-log">
          {chatMessages.map((message, index) => <p className={message.from} key={`${message.text}-${index}`}>{message.text}</p>)}
          {chatTyping && <p className="typing">Консультант печатает…</p>}
        </div>
        <form className="chat-compose" onSubmit={(event) => { event.preventDefault(); sendChat(); }}>
          <input value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Введите сообщение…" onFocus={ding} />
          <button type="submit">➤</button>
        </form>
      </aside> : chatClosedCount >= 3 && <button className={`chat-launcher stage-${chatLauncherStage}`} onClick={openChat}>💬<span>{chatUnread || '•'}</span><small>МАРИНА</small></button>}
      {chatSoundWarning && <aside className="sound-warning"><b>🔊 ДЛЯ КОРРЕКТНОЙ РАБОТЫ КОНСУЛЬТАНТА ВКЛЮЧИТЕ ЗВУК</b><button onClick={() => { setChatSoundWarning(false); ding(); }}>ВКЛЮЧИТЬ ЗВУК</button><button onClick={dismissSoundWarning}>×</button></aside>}
      {cookieVisible && <aside className="cookie"><b>МЫ ЦЕНИМ ВАШУ КОНФИДЕНЦИАЛЬНОСТЬ</b><p>Три разные кнопки. Один и тот же результат.</p><div><button onClick={acceptCookies}>ПРИНЯТЬ ВСЕ</button><button onClick={acceptCookies}>ТОЛЬКО НЕОБХОДИМЫЕ</button><button onClick={acceptCookies}>ОТКЛОНИТЬ ВСЕ</button></div></aside>}
      <button className="bottom-app" onClick={() => setToast('УСТАНОВКА НАЧНЁТСЯ ПОСЛЕ ЗАПОЛНЕНИЯ ФОРМЫ')}>⬇ СКАЧАТЬ ПРИЛОЖЕНИЕ — В НЁМ ЭТОТ ЖЕ САЙТ</button>
      <div className="floating" onClick={() => setModal('discount')}>🎁<span>−3%</span></div>
      {toast && <button className="toast" onClick={() => setToast('')}>{toast} ×</button>}
      {refreshing && <div className="refresh-overlay"><div /><b>{refreshing}</b><span>REFRESH · 180 MB JS · NO CACHE</span></div>}

      {modal && <div className="modal-backdrop">
        <section className={`modal-window ${modal === 'video' ? 'video-modal' : ''}`}>
          {modal === 'geo' && <><em>Шаг 0 из 97</em><h2>РАЗРЕШИТЬ ДОСТУП К ТОЧНОМУ МЕСТОПОЛОЖЕНИЮ?</h2><p>Сайт ещё не загрузился, но нам уже очень надо.</p><button onClick={() => { setCity('Москва (определено с точностью 1 847 км)'); setModal('discount'); }}>РАЗРЕШИТЬ НАВСЕГДА</button><button onClick={() => setModal('discount')}>ОТКАЗАТЬ И ВСЁ РАВНО УКАЗАТЬ ГОРОД</button></>}
          {modal === 'discount' && <><em>Персональное предложение для каждого</em><h2>ПОЛУЧИТЕ СКИДКУ 3%</h2><p>Оставьте телефон, паспорт и короткую автобиографию.</p><button onClick={() => setModal('')}>ПОДРОБНЕЕ</button></>}
          {modal === 'video' && <><div className="drone">🚁</div><em>КОРПОРАТИВНЫЙ ФИЛЬМ · AUTOPLAY · SOUND ON</em><h2>НАМ 15 ЛЕТ УЖЕ 12 ЛЕТ</h2><p>Квадрокоптер летит над бизнес-центром. Директор смотрит вдаль. Сотрудники энергично перекладывают бумаги.</p><button onClick={() => { ding(); setModal(''); }}>ЗАКРЫТЬ ВИДЕО И УСЛЫШАТЬ ДЗЫНЬ</button></>}
          {modal === 'price' && <><em>Цена по запросу</em><h2>КАКАЯ ИМЕННО ЦЕНА ВАС ИНТЕРЕСУЕТ?</h2><p>Оставьте контакты. Менеджер назовёт цену после пятого уточняющего звонка.</p><button onClick={() => { setModal(''); document.querySelector('.serious-form')?.scrollIntoView(); }}>ПОДРОБНЕЕ</button></>}
          {modal === 'expired' && <><em>Security event</em><h2>SESSION EXPIRED</h2><p>Корзина очищена, фильтры сброшены, форма забыта. Зато ваш утеплитель никто не украл.</p><button onClick={() => { setCart(0); setFilters({ size: '', color: '', heat: '' }); setModal(''); }}>ВОЙТИ ЗАНОВО</button></>}
        </section>
      </div>}

      {cancelStep > 0 && <div className="modal-backdrop"><section className="modal-window cancel-modal">
        <em>Отмена · шаг {cancelStep} из неизвестного количества</em>
        {cancelStep === 1 && <><h2>ВЫ УВЕРЕНЫ?</h2><button onClick={() => setCancelStep(2)}>ДА</button></>}
        {cancelStep === 2 && <><h2>ТОЧНО ХОТИТЕ ОТМЕНИТЬ?</h2><button onClick={() => setCancelStep(3)}>ДА, ТОЧНО</button></>}
        {cancelStep === 3 && <><h2>ВСЕ НЕСОХРАНЁННЫЕ ДАННЫЕ БУДУТ ПОТЕРЯНЫ</h2><button onClick={() => setCancelStep(4)}>ПРОДОЛЖИТЬ</button></>}
        {cancelStep === 4 && <><h2>ПОЧЕМУ ВЫ РЕШИЛИ ОТМЕНИТЬ?</h2><textarea minLength={200} value={cancelReason} onChange={(event) => setCancelReason(event.target.value)} placeholder="Обязательное поле. Минимум 200 символов." /><button disabled={cancelReason.length < 200} onClick={() => setCancelStep(5)}>ОТПРАВИТЬ ПРИЧИНУ ({cancelReason.length}/200)</button></>}
        {cancelStep === 5 && <><h2>ВЫ УВЕРЕНЫ, ЧТО ПРИЧИНА ВЕРНА?</h2><button onClick={() => { setCancelStep(0); setToast('СПАСИБО ЗА ОБРАТНУЮ СВЯЗЬ. НИЧЕГО НЕ ОТМЕНЕНО.'); }}>ДА</button></>}
      </section></div>}

      <div className="print-bloat">{Array.from({ length: 34 }, (_, index) => <section className="print-page" key={index}><h1>В ПРИЛОЖЕНИИ УДОБНЕЕ</h1><p>Печатная страница {index + 1} из 34. Баннер, меню, cookie, консультант и юридический текст успешно напечатаны.</p></section>)}</div>
    </main>
  );
}
