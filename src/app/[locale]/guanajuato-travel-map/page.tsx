import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SITE } from '@/config/site';
import { copy, places } from './routes';

const slug = 'guanajuato-travel-map';
const url = (lang: string) => `https://www.monumentoalpipila.com/${lang}/${slug}`;
const language = (s: string) => s === 'zh' || s === 'es' ? s : 'en';
type Props = { params: Promise<{locale: string}> };

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const lang = language((await params).locale);
  const { title, description } = copy[lang];
  return {
    title, description,
    alternates: { canonical: url(lang), languages: {
      en: url('en'), es: url('es'), zh: url('zh'), 'x-default': url('en'),
    }},
    openGraph: { title, description, url: url(lang), type: 'article', locale: ({en:"en_US",es:"es_MX",zh:"zh_CN"})[lang], images: [SITE.heroImageUrl] },
    twitter: { card: 'summary_large_image', title, description, images: [SITE.heroImageUrl] },
  };
}

const colors = ['#923b24','#176141','#145a9b','#713780','#795400'];
const code = (i: number) => 'ABCDE'[i];
const resources = [
  'https://guanajuatocapitalturismo.com/wp-content/uploads/2025/08/Triptico-Consejo-MAPA.pdf',
  'https://guanajuatocapitalturismo.com/imperdibles/',
  'https://www.guanajuatocapital.gob.mx/noticias/reposicionan-a-la-presa-de-la-olla-como-polo-turistico-con-amplia-oferta-gastronomica-artistica-y-cultural/',
  'https://www.guanajuatocapital.gob.mx/wp-content/uploads/2020/07/PUEBLOS-MINEROS-MEMORIAS-2023.pdf#page=143',
  'https://guanajuato.travel/el-funicular-panoramico-de-guanajuato/',
  'https://www.cultura.ugto.mx/museosygalerias/museo-de-mineralogia-eduardo-villasenor-sohle',
];
const link = 'inline-flex min-h-12 items-center underline underline-offset-4 focus-visible:outline-2';
const heading = 'font-display text-2xl font-semibold';

const hotelUrl = 'https://hk.trip.com/hotels/detail/?cityId=9674&hotelId=3123375&Allianceid=7974128&SID=339472939&trip_sub1=&trip_sub3=D22938393';
const hotel = {
  zh: {
    title: '日落后住在皮皮拉山顶',
    stay: 'Hotel Balcón del Cielo 距皮皮拉纪念碑不到 100 米。带行李时，先向酒店确认下车点到前台的坡道和台阶。入住时间为 15:00–23:30，退房时间为 07:00–11:00。',
    visit: '公共观景台可免费自助游览，无需订房。住宿预订不是景点门票，缆车权益请看所选房型的条款。',
    disclosure: '通过此链接订房，本站可能获得佣金。点击后将前往 Trip.com 香港站，平台会收到推广标识，并按其隐私政策处理数据。房价和空房以所选日期为准。',
    privacy: '本站隐私政策',
    action: '在 Trip.com 查看房价和空房',
  },
  en: {
    title: 'Stay on the hill after sunset',
    stay: 'Hotel Balcón del Cielo is less than 100 metres from the El Pípila monument. With luggage, ask the hotel about slopes and steps between the drop-off point and reception. Check in from 15:00 to 23:30 and check out from 07:00 to 11:00.',
    visit: 'You can visit the public lookout independently for free. A room booking is separate from admission tickets. Check your room terms for any funicular benefits.',
    disclosure: 'We may earn a commission if you book through this link. Trip.com Hong Kong receives referral identifiers when you follow the link and handles data under its own privacy policy. Rates and availability depend on your dates.',
    privacy: 'Our privacy policy',
    action: 'Check rates and availability on Trip.com',
  },
  es: {
    title: 'Dormir en el cerro después del atardecer',
    stay: 'El Hotel Balcón del Cielo está a menos de 100 metros del monumento al Pípila. Si llevas maletas, pregunta al hotel por las pendientes y escaleras desde donde te deja el taxi hasta la recepción. Entrada de 15:00 a 23:30 y salida de 07:00 a 11:00.',
    visit: 'Puedes visitar el mirador público gratis y por tu cuenta. La reserva de alojamiento es independiente de las entradas. Consulta las condiciones de tu habitación para saber si incluye algún viaje en funicular.',
    disclosure: 'Podemos recibir una comisión si reservas mediante este enlace. Al abrirlo, Trip.com Hong Kong recibe identificadores de afiliación y trata los datos según su política de privacidad. Las tarifas y la disponibilidad dependen de tus fechas.',
    privacy: 'Nuestra política de privacidad',
    action: 'Ver tarifas y disponibilidad en Trip.com',
  },
};

function HilltopStay({ lang }: { lang: keyof typeof hotel }) {
  const h = hotel[lang];
  return (
    <aside aria-labelledby="hilltop-stay" className="space-y-3 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 sm:p-6">
      <h3 id="hilltop-stay" className="font-display text-xl font-semibold">{h.title}</h3>
      <p>{h.stay}</p>
      <p>{h.visit}</p>
      <p id="stay-disclosure" className="text-sm leading-relaxed">
        {h.disclosure}{' '}
        <a className={link} href={`/${lang}/privacy-policy#trip-booking`}>{h.privacy}</a>
      </p>
      <a href={hotelUrl} rel="sponsored nofollow noopener" aria-describedby="stay-disclosure"
        className="flex min-h-[64px] w-full items-center justify-center rounded-lg bg-[#124534] px-4 py-4 text-center font-semibold text-white hover:underline focus-visible:outline-4 focus-visible:-outline-offset-8 focus-visible:outline-white focus-visible:ring-4 focus-visible:ring-amber-400">
        {h.action}
      </a>
    </aside>
  );
}

export default async function TravelMap({params}: Props) {
  const lang = language((await params).locale);
  setRequestLocale(lang);
  const c = copy[lang];
  const l = c.labels;
  return <>
    <Header detail />
    <main className="mx-auto max-w-4xl px-4 pb-14 pt-24 sm:px-6 [overflow-wrap:anywhere]">
      <article className="space-y-8 leading-relaxed">
        <h1 className="font-display text-4xl font-semibold">{c.h}</h1>
        <p>{c.intro}</p>
        <div className="grid items-center gap-5 md:grid-cols-2">
          <figure>
            <svg className="mx-auto w-full max-w-sm rounded-xl" viewBox="0 0 350 405" role="img" aria-label={l[0]}>
              <rect width="350" height="405" fill="#faf4e5" />
              <path d="M0 50 Q120 10 175 56 T350 52 M0 28 Q120 -12 175 34 T350 30 M0 344 Q85 395 167 330 T350 300" fill="none" stroke="#ddd3ad" strokeWidth="6" />
              <ellipse cx="156" cy="203" rx="132" ry="84" fill="#eee3cc" />
              <ellipse cx="315" cy="374" rx="31" ry="22" fill="#aad6e1" />
              <path d="M318 66V26 M311 36L318 24L325 36" stroke="#303d30" strokeWidth="2" fill="none" />
              <text x="318" y="83" textAnchor="middle" fill="#303d30">N</text>
              <g fill="#514a38" fontSize="13" fontWeight="bold">
                <text x="127" y="22">Santa Rosa</text>
                <text x="213" y="188">Centro</text>
                <text x="80" y="307">El Pípila</text>
                <text x="11" y="348">Marfil</text>
                <text x="146" y="388">Presa de la Olla</text>
              </g>
              {colors.map((color,i) => <polyline key={color} fill="none" stroke={color} strokeWidth="4" strokeDasharray="6 4"
                points={places.slice(i*3,i*3+3).map(([, ,x,y]) => x+','+y).join(' ')} />)}
              {places.map(([name,,x,y],j) => <g key={name} transform={`translate(${x} ${y})`}>
                <title>{name}</title>
                <circle r="16" fill={colors[Math.floor(j/3)]} />
                <text textAnchor="middle" y="5" fontSize="14" fill="white" fontWeight="bold">{code(Math.floor(j/3))}{j%3+1}</text>
              </g>)}
            </svg>
            <figcaption className="mt-2 text-sm">{l[0]}</figcaption>
          </figure>
          <nav aria-label={c.h} className="grid gap-2">
            {c.routes.map(([name,time],i) => <a key={name} href={'#route-'+code(i)}
              className="flex items-center gap-3 rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)] p-3 hover:underline focus-visible:outline-2">
              <b className="rounded-full px-3 py-1 text-white" style={{backgroundColor:colors[i]}}>{code(i)}</b>
              <span>{name}<br/><small>{time}</small></span>
            </a>)}
          </nav>
        </div>
        {c.routes.map(([name,time,plan,steps],i) => <section key={name} id={'route-'+code(i)} className="scroll-mt-24 space-y-4">
          <h2 className={heading}>{code(i)} · {name}</h2>
          <p><strong>{time}</strong> · {plan}</p>
          <ol className="space-y-3">
            {steps.map((step,j) => {
              const [place,path,,,minutes] = places[3*i+j];
              const href = path && ('/'+lang+(path.startsWith('/') ? path : '/attractions/'+path));
              const query = encodeURIComponent(place+', Guanajuato, México');
              return <li key={place} className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-4 py-3">
                <h3 className="font-semibold">{code(i)}{j+1} · {href ? <a className={link+' max-w-full'} href={href}>{place}</a> : place}</h3>
                <p>{step}</p>
                <div className="flex flex-wrap items-center justify-between gap-x-4 text-sm">
                  <span>{minutes} {l[2]}</span>
                  <a className={link} href={'https://www.google.com/maps/search/?api=1&query='+query}>{l[1]}<span className="sr-only"> · {place}</span> ↗</a>
                </div>
              </li>;
            })}
          </ol>
          {code(i) === 'D' && <HilltopStay lang={lang} />}
        </section>)}
        <section><h2 className={heading}>{l[3]}</h2><p className="mt-3">{c.tips}</p></section>
        <section><h2 className={heading}>{l[4]}</h2>
          {c.faq.map(([q,a]) => <div key={q}><h3 className="mt-5 font-semibold">{q}</h3><p>{a}</p></div>)}
        </section>
        <section><h2 className={heading}>{l[5]}</h2>
          <div className="flex flex-wrap gap-x-5">
            {resources.map((href,i) => <a key={href} className={link} href={href}>{l[i+6]} ↗</a>)}
            <a className={link} href={`/${lang}/guanajuato-one-day-itinerary`}>{l[12]}</a>
            <a className={link} href={`/${lang}/como-llegar-al-pipila`}>{l[13]}</a>
          </div>
        </section>
      </article>
    </main>
    <Footer />
  </>;
}
