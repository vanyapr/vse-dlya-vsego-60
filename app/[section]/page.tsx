import type { Metadata } from 'next';
import Link from 'next/link';

const navigation = [
  ['resheniya', 'РЕШЕНИЯ'],
  ['vozmozhnosti', 'ВОЗМОЖНОСТИ'],
  ['ekspertiza', 'ЭКСПЕРТИЗА'],
  ['ekosistema', 'ЭКОСИСТЕМА'],
] as const;

const sections = {
  resheniya: {
    title: 'РЕШЕНИЯ, КОТОРЫЕ ИЩУТ ПРОБЛЕМУ',
    label: 'SOLUTION ECOSYSTEM 360°',
    lead: 'Мы сначала внедряем, потом выясняем, зачем. Такой подход экономит до 137% времени на исследование задачи.',
    metric: '+438%',
    metricLabel: 'рост взаимодействий с интерфейсом',
    items: ['Нано-крепёж как сервис', 'Утеплитель по подписке', 'Кирпич с личным кабинетом', 'Гвоздь с искусственным интеллектом', 'Корпоративная монтажная пена', 'Доска с блокчейном'],
  },
  vozmozhnosti: {
    title: 'ВОЗМОЖНОСТИ БЕЗ ОГРАНИЧЕНИЙ И СМЫСЛА',
    label: 'CAPABILITIES FIRST',
    lead: 'Если функция существует в браузере, мы обязательно применим её одновременно с остальными — желательно выше первого экрана.',
    metric: '180 МБ',
    metricLabel: 'уважения в основном JavaScript-бандле',
    items: ['Scroll-driven загрузка формы', 'Popover внутри модального окна', 'Subgrid для одной кнопки', 'View Transition при смене города', 'Container Query для телефона', ':has() ради изменения оттенка серого'],
  },
  ekspertiza: {
    title: 'ЭКСПЕРТИЗА, КОТОРУЮ НЕЛЬЗЯ ПРОВЕРИТЬ',
    label: '29 ЛЕТ ВЧЕРА',
    lead: 'Мы не показываем макеты, не проводим тесты и не задаём пользователям вопросов. Поэтому обратная связь никогда не мешает результату.',
    metric: '100%',
    metricLabel: 'проектов успешно сданы на прод',
    items: ['Аудит без просмотра сайта', 'Исследование без респондентов', 'Прототип в JPEG с водяным знаком', 'Lighthouse со второго запуска', 'Accessibility в презентации', 'Аналитика, доказывающая успех'],
  },
  ekosistema: {
    title: 'ЭКОСИСТЕМА ВСЕГО ДЛЯ ВСЕГО',
    label: 'SUPERAPP PLATFORM UNIVERSE',
    lead: 'Сайт, приложение, чат, PDF, баннер, cookie и менеджер соединены в единую среду, из которой практически невозможно выйти.',
    metric: '740',
    metricLabel: 'городов в селекте без поиска',
    items: ['Марина Онлайн', 'Приложение с копией сайта', 'PDF на чёрном фоне', '37 необходимых cookie', 'Call tracking каждые 1,2 секунды', 'CRM, которая обязательно перезвонит'],
  },
} as const;

type SectionKey = keyof typeof sections;

export function generateStaticParams() {
  return navigation.map(([section]) => ({ section }));
}

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }): Promise<Metadata> {
  const { section } = await params;
  const content = sections[section as SectionKey] ?? sections.resheniya;
  return {
    title: `${content.title} | Всё для всего`,
    description: content.lead,
  };
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const active = (section in sections ? section : 'resheniya') as SectionKey;
  const content = sections[active];

  return (
    <main className={`section-page section-${active}`}>
      <div className="app-strip">📱 В ПРИЛОЖЕНИИ ЭТА СТРАНИЦА ЕЩЁ НЕУДОБНЕЕ <button>СКАЧАТЬ 480 МБ</button></div>
      <header className="header">
        <Link className="logo" href="/">ВСЁ<br />ДЛЯ ВСЕГО<span>®™</span></Link>
        <nav>
          {navigation.map(([href, label], index) => <Link className={active === href ? 'active' : ''} href={`/${href}`} target={index % 2 ? '_self' : '_blank'} key={href}>{label}</Link>)}
        </nav>
        <div className="header-actions"><button>🚀</button><button>☰</button><button>★</button></div>
      </header>

      <section className="section-hero">
        <div className="sale-ribbon">ВЫ НА СТРАНИЦЕ «{navigation.find(([key]) => key === active)?.[1]}» • НАЗАД МОЖНО, НО НЕ НУЖНО</div>
        <p className="eyebrow">{content.label}</p>
        <h1>{content.title}</h1>
        <p className="section-lead">{content.lead}</p>
        <div className="section-cta">
          <a href="?action=more&id=77421">ПОДРОБНЕЕ</a>
          <a href="?action=even-more&id=77421" target="_blank">ЕЩЁ ПОДРОБНЕЕ</a>
          <Link href="/">ВЕРНУТЬСЯ В МАГАЗИН*</Link>
        </div>
        <div className="section-metric"><b>{content.metric}</b><span>{content.metricLabel}</span><small>*по внутренней методике без контрольной группы</small></div>
      </section>

      <section className="section-content">
        <div className="section-grid">
          {content.items.map((item, index) => (
            <article className={`section-card card-${index + 1}`} key={item}>
              <span>{['🚀','★','⚙️','🔥','🧬','📈'][index]}</span>
              <small>МОДУЛЬ 0{index + 1} / READY / 200 OK</small>
              <h2>{item}</h2>
              <p>Комплексное инновационное решение полного цикла для повышения синергии, вовлечённости и количества кликов мимо нужной кнопки.</p>
              <button>ПОДРОБНЕЕ</button>
            </article>
          ))}
        </div>

        <div className="section-table">
          <h2>СРАВНЕНИЕ, КОТОРОЕ НИЧЕГО НЕ ОБЪЯСНЯЕТ</h2>
          <div><b>Параметр</b><b>Базовый</b><b>Премиум</b><b>Enterprise</b></div>
          {['Синергия','Digital','Нано','Инновационность','Позвонит менеджер'].map((row, index) => <div key={row}><span>{row}</span><span>{index % 2 ? '100' : '50'}</span><span>{index % 3 ? '300' : '∞'}</span><span>ПО ЗАПРОСУ</span></div>)}
        </div>
      </section>

      <aside className="section-popup"><b>ОСТАЛИСЬ ВОПРОСЫ?</b><p>Марина уже изучает ваше поведение на этой странице.</p><button>ПОДРОБНЕЕ</button></aside>
      <footer><b>ВСЁ ДЛЯ ВСЕГО®</b><Link href="/">ГЛАВНАЯ</Link><p>URL теперь означает чуть больше, чем раньше. Приносим формальные извинения.</p></footer>
    </main>
  );
}
