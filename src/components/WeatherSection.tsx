import { useTranslations } from 'next-intl';

const municipal = 'https://smn.conagua.gob.mx/es/pronostico-del-tiempo-por-municipios';
const storms = 'https://smn.conagua.gob.mx/es/pronosticos/avisos/aviso-de-potencial-de-tormentas';
const bulletin = 'https://smn.conagua.gob.mx/es/pronosticos/pronosticossubmenu/pronostico-meteorologico-general';
const card = { background: 'var(--card-bg)', border: '1px solid var(--border-color)', boxShadow: 'var(--card-shadow)' };
const action = 'inline-flex min-h-12 items-center rounded-xl px-4 py-2 font-medium underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2';
const tag = { background: 'var(--tag-bg)', color: 'var(--tag-text)' };

export default function WeatherSection() {
  const t = useTranslations('weather');
  return (
    <section id="weather" className="section-padding">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold mb-2" style={{ color: 'var(--text-primary)' }}>
          {t('title')}
        </h2>
        <p className="mb-8" style={{ color: 'var(--text-muted)' }}>
          {t('subtitle')}
        </p>
        <div className="w-12 h-0.5 mb-10" style={{ background: 'var(--accent)' }} />
        <div className="grid gap-6 lg:grid-cols-5">
          <div className="min-w-0 rounded-2xl p-6 lg:col-span-2" style={card}>
            <div aria-hidden="true" style={{ color: 'var(--accent)' }}>
              <svg width={32} height={32} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="8.5" cy="6" r="2.6" />
                <line x1="8.5" y1="1.5" x2="8.5" y2="3" />
                <line x1="4" y1="6" x2="5.5" y2="6" />
                <line x1="11.5" y1="6" x2="13" y2="6" />
                <line x1="5.3" y1="2.8" x2="6.4" y2="3.9" />
                <line x1="11.7" y1="9.2" x2="10.6" y2="8.1" />
                <path d="M18.5 15.5h-8.7a4 4 0 0 1-1.2-7.8 5 5 0 0 1 9.8.5 3.4 3.4 0 0 1 .1 7.3z" />
              </svg>
            </div>
            <h3 className="mt-3 font-display text-xl font-semibold">{t('local')}</h3>
            <p className="my-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t('localText')}</p>
            <a className={action} style={tag} href={municipal} hrefLang="es" rel="noreferrer">{t('localLink')}</a>
          </div>
          <div className="min-w-0 rounded-2xl p-6 lg:col-span-3" style={card}>
            <h3 className="font-display text-xl font-semibold">{t('alerts')}</h3>
            <p className="my-4 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{t('alertsText')}</p>
            <div className="flex flex-wrap gap-3">
              <a className={action} style={tag} href={storms} hrefLang="es" rel="noreferrer">{t('stormLink')}</a>
              <a className={action} style={tag} href={bulletin} hrefLang="es" rel="noreferrer">{t('bulletinLink')}</a>
            </div>
          </div>
        </div>
        <p className="mt-6 text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>{t('privacy')}</p>
      </div>
    </section>
  );
}
