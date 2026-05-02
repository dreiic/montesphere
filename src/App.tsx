import { useState } from 'react'
import './App.css'
import {
  Anchor,
  ArrowRight,
  Globe,
  Home,
  Mountain,
  Waves,
  Wrench,
  Menu,
  X,
} from 'lucide-react'

type Lang = 'de' | 'en' | 'sr'
type Loc = { de: string; en: string; sr: string }
const t = (de: string, en: string, sr: string): Loc => ({ de, en, sr })
const p = (loc: Loc, lang: Lang) => loc[lang]

const nav = {
  ecosystem: t('Ökosystem', 'Ecosystem', 'Ekosistem'),
  companies: t('Bereiche', 'Areas', 'Oblast'),
  howItWorks: t('Systemlogik', 'How it works', 'Logika'),
  contact: t('Kontakt', 'Contact', 'Kontakt'),
}

const hero = {
  eyebrow: t('Das vernetzte Montenegro-System', 'The connected Montenegro system', 'Povezani crnogorski sistem'),
  title: 'Montesphere',
  sub: t(
    'Ein orchestriertes Netzwerk aus Tourismus, Immobilien, Umsetzung und regionalen Erlebniswelten.',
    'An orchestrated network of tourism, property, execution and regional project worlds.',
    'Orkestrirana mreža turizma, nekretnina, realizacije i regionalnih doživljajnih svjetova.',
  ),
}

const intro = {
  eyebrow: t('Die Idee', 'The idea', 'Ideja'),
  title: t('Kein Sammelsurium. Ein System.', 'Not a collection. A system.', 'Ne kolekcija. Sistem.'),
  body: t(
    'Montesphere ist die strategische Klammer eines Leistungsnetzwerks mit klaren Rollen. Tourismus, Immobilien, Bau und regionale Projektwelten greifen ineinander – aus vielen Angeboten entsteht ein einheitliches, vertrauenswürdiges Ganzes.',
    'Montesphere is the strategic framework of a performance network with clear roles. Tourism, property, construction and regional project worlds interlock – turning many offerings into one coherent, trusted system.',
    'Montesphere je strateški okvir mreže usluga s jasnim ulogama. Turizam, nekretnine, gradnja i regionalni projektni svjetovi se prožimaju – od mnoštva ponuda nastaje jedinstven, pouzdan sistem.',
  ),
}

type EntityType = 'operative' | 'brand'

interface Entity {
  id: string
  icon: React.ElementType
  type: EntityType
  typeBadge: Loc
  name: string
  tagline: Loc
  description: Loc
  accentClass: string
}

const entities: Entity[] = [
  {
    id: 'monte-i-more',
    icon: Anchor,
    type: 'operative',
    typeBadge: t('Operative Gesellschaft', 'Operative company', 'Operativno društvo'),
    name: 'Monte i More',
    tagline: t('Tourismus zwischen Küste und Bergen', 'Tourism between coast and mountains', 'Turizam između obale i planina'),
    description: t(
      'Die einzige operative Tourismus-Gesellschaft im System. Buchungen, Apartments, Boote und die gesamte touristische Vermarktung laufen hier zusammen – hochwertig, zuverlässig, zentral.',
      'The only operative tourism company in the system. Bookings, apartments, boats and all tourism marketing converge here – premium, reliable, central.',
      'Jedino operativno turističko društvo u sistemu. Rezervacije, apartmani, brodovi i cjelokupni turistički marketing se ovdje spajaju – premium, pouzdano, centralno.',
    ),
    accentClass: 'text-brass',
  },
  {
    id: 'immo-monte',
    icon: Home,
    type: 'operative',
    typeBadge: t('Operative Gesellschaft', 'Operative company', 'Operativno društvo'),
    name: 'Immo Monte',
    tagline: t('Immobilien & Relocation', 'Property & relocation', 'Nekretnine i relokacija'),
    description: t(
      'Der Immobilien- und Relocation-Bereich. Nicht nur Vermittlung – sondern Begleitung bei Kauf, Aufenthalt, Firmengründung, Behörden und Netzwerk vor Ort in Montenegro.',
      'The property and relocation area. Not just brokerage – but guidance through purchase, residence, company formation, authorities and local network in Montenegro.',
      'Oblast nekretnina i relokacije. Ne samo posredovanje – već vođenje kroz kupovinu, boravak, osnivanje firme, vlasti i lokalnu mrežu u Crnoj Gori.',
    ),
    accentClass: 'text-stone',
  },
  {
    id: 'docc',
    icon: Wrench,
    type: 'operative',
    typeBadge: t('Operative Gesellschaft', 'Operative company', 'Operativno društvo'),
    name: 'DOCC',
    tagline: t('Bau & Realisierung', 'Construction & execution', 'Gradnja i realizacija'),
    description: t(
      'Der Umsetzungs- und Baubereich des Systems. DOCC steht für Machbarkeit – Projektbegleitung, Bauausführung, technische Realisierung. Ideen bleiben nicht auf dem Papier.',
      'The construction and execution arm of the system. DOCC stands for feasibility – project guidance, building work, technical execution. Ideas do not stay on paper.',
      'Izvođački i građevinski krak sistema. DOCC znači izvedivost – vođenje projekata, izvođenje radova, tehnička realizacija. Ideje ne ostaju na papiru.',
    ),
    accentClass: 'text-terracotta',
  },
  {
    id: 'rozaje-365',
    icon: Mountain,
    type: 'brand',
    typeBadge: t('Produktmarke unter Monte i More', 'Product brand under Monte i More', 'Brend pod Monte i More'),
    name: 'Rožaje 365',
    tagline: t('Alpine Projektwelt des Nordens', 'Alpine project world of the north', 'Alpinski projektni svijet sjevera'),
    description: t(
      'Die nördliche Erlebnismarke: Berge, Wintertourismus, Natur und langfristiges Entwicklungspotenzial rund um Rožaje. Eine Zukunftsregion mit alpiner Projektkraft.',
      'The northern experience brand: mountains, winter tourism, nature and long-term development potential around Rožaje. A future region with alpine project strength.',
      'Sjeverni doživljajni brend: planine, zimski turizam, priroda i dugoročni razvojni potencijal oko Rožaja. Buduća regija s alpinskom projektnom snagom.',
    ),
    accentClass: 'text-cream',
  },
  {
    id: 'montestate-marine',
    icon: Waves,
    type: 'brand',
    typeBadge: t('Produktmarke unter Monte i More', 'Product brand under Monte i More', 'Brend pod Monte i More'),
    name: 'Montestate & Marine',
    tagline: t('Küste, Marine & Premium-Lifestyle', 'Coast, marine & premium lifestyle', 'Obala, more i premium stil'),
    description: t(
      'Die elegante Küsten- und Marinewelt des Systems: Meer, Boote, Lifestyle und küstennahe Montenegro-Erlebnisse auf höchstem Niveau.',
      'The elegant coastal and marine world: sea, boats, lifestyle and premium coastal Montenegro experiences at the highest level.',
      'Elegantni obalni i maritimni svijet sistema: more, brodovi, životni stil i premium crnogorska iskustva uz obalu.',
    ),
    accentClass: 'text-cream',
  },
]

const steps = [
  {
    num: '01',
    label: t('Aufmerksamkeit', 'Attention', 'Pažnja'),
    body: t(
      'Rožaje 365 oder Montestate & Marine holen Interessenten emotional ab – über Berge, Küste oder Lifestyle.',
      'Rožaje 365 or Montestate & Marine attract interest emotionally – through mountains, coast or lifestyle.',
      'Rožaje 365 ili Montestate & Marine privlače pažnju emocionalno – kroz planine, obalu ili životni stil.',
    ),
  },
  {
    num: '02',
    label: t('Vertrauen', 'Trust', 'Povjerenje'),
    body: t(
      'Monte i More baut touristisches Vertrauen auf – durch echte Buchungen, Erlebnisse und lokale Qualität.',
      'Monte i More builds tourism trust – through real bookings, experiences and local quality.',
      'Monte i More gradi turističko povjerenje – kroz stvarne rezervacije, iskustva i lokalnu kvalitetu.',
    ),
  },
  {
    num: '03',
    label: t('Vertiefung', 'Deepening', 'Produbljivanje'),
    body: t(
      'Immo Monte begleitet den Schritt zu Eigentum, Aufenthalt oder Investition – verlässlich und langfristig.',
      'Immo Monte accompanies the step toward property, residence or investment – reliably and long-term.',
      'Immo Monte prati korak prema nekretninama, boravku ili investiciji – pouzdano i dugoročno.',
    ),
  },
  {
    num: '04',
    label: t('Umsetzung', 'Execution', 'Realizacija'),
    body: t(
      'DOCC schließt den Kreis: Ideen werden real. Projekte, Bau, Umsetzung – mit dem Netzwerk des Systems.',
      'DOCC closes the loop: ideas become real. Projects, construction, execution – with the system\'s network.',
      'DOCC zatvara krug: ideje postaju stvarnost. Projekti, gradnja, izvođenje – s mrežom sistema.',
    ),
  },
]

const closing = {
  title: t('Ordnung in die Vielfalt.', 'Order from complexity.', 'Red iz raznolikosti.'),
  body: t(
    'Montesphere ist kein Verkaufsversprechen, sondern eine strategische Wirklichkeit. Jede Einheit hat eine klare Rolle, jeder Besucher findet den richtigen Weg.',
    'Montesphere is not a sales promise – it is a strategic reality. Every unit has a clear role, every visitor finds the right path.',
    'Montesphere nije prodajno obećanje – to je strateška stvarnost. Svaka jedinica ima jasnu ulogu, svaki posjetilac pronalazi pravi put.',
  ),
  cta: t('Kontakt aufnehmen', 'Get in touch', 'Kontaktirajte nas'),
}

export default function App() {
  const [lang, setLang] = useState<Lang>('de')
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-cream text-ink">
      <Header lang={lang} setLang={setLang} menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main>
        <Hero lang={lang} />
        <Intro lang={lang} />
        <EntityGrid lang={lang} />
        <SystemFlow lang={lang} />
        <Closing lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  )
}

function Header({ lang, setLang, menuOpen, setMenuOpen }: {
  lang: Lang; setLang: (l: Lang) => void; menuOpen: boolean; setMenuOpen: (v: boolean) => void
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-cream/10 bg-deep/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <a href="#" className="flex items-center gap-2.5">
          <Globe className="size-5 text-brass" />
          <span className="font-serif text-[1.15rem] font-light tracking-wide text-cream">Montesphere</span>
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {([['#ecosystem', nav.ecosystem], ['#areas', nav.companies], ['#flow', nav.howItWorks], ['#contact', nav.contact]] as [string, Loc][]).map(([href, label]) => (
            <a key={href} href={href} className="eyebrow text-[9.5px] tracking-[0.14em] text-cream/60 transition hover:text-cream">
              {p(label, lang)}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <div className="flex items-center gap-2.5 text-[10px] tracking-[0.18em] uppercase text-cream/50">
            {(['de', 'en', 'sr'] as Lang[]).map((l) => (
              <button key={l} type="button" onClick={() => setLang(l)}
                className={`transition ${l === lang ? 'font-semibold text-brass' : 'hover:text-cream/80'}`}>
                {l === 'sr' ? 'ME' : l.toUpperCase()}
              </button>
            ))}
          </div>
          <button type="button" className="text-cream/70 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="border-t border-cream/10 bg-deep px-6 pb-6 pt-4 md:hidden">
          {([['#ecosystem', nav.ecosystem], ['#areas', nav.companies], ['#flow', nav.howItWorks], ['#contact', nav.contact]] as [string, Loc][]).map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}
              className="block border-b border-cream/10 py-3.5 text-[12px] uppercase tracking-[0.14em] text-cream/70">
              {p(label, lang)}
            </a>
          ))}
        </div>
      )}
    </header>
  )
}

function Hero({ lang }: { lang: Lang }) {
  return (
    <section id="ecosystem" className="relative flex min-h-screen items-center justify-center overflow-hidden bg-deep px-6 pb-24 pt-32 text-cream">
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="absolute h-[900px] w-[900px] rounded-full border border-cream/[0.04]" />
        <div className="absolute h-[640px] w-[640px] rounded-full border border-cream/[0.06]" />
        <div className="absolute h-[380px] w-[380px] rounded-full border border-cream/[0.08]" />
        <div className="absolute h-[160px] w-[160px] rounded-full border border-cream/10" />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_60%,oklch(0.45_0.09_205/0.25),transparent)]" />
      <div className="relative mx-auto max-w-3xl text-center">
        <p className="eyebrow mb-7 text-[10px] tracking-[0.25em] text-brass/80">{p(hero.eyebrow, lang)}</p>
        <h1 className="display text-[clamp(4.5rem,14vw,10rem)] leading-[0.9] tracking-[-0.02em] text-cream">{hero.title}</h1>
        <p className="mx-auto mt-10 max-w-lg font-serif text-[clamp(1.1rem,2.2vw,1.5rem)] leading-[1.45] text-cream/62">{p(hero.sub, lang)}</p>
        <div className="mt-14 flex items-center justify-center gap-6">
          <a href="#areas" className="inline-flex items-center gap-3 bg-brass px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] text-deep transition hover:bg-cream">
            {p(t('Bereiche entdecken', 'Explore areas', 'Istraži oblasti'), lang)}
            <ArrowRight className="size-3.5" />
          </a>
          <a href="#flow" className="text-[11px] uppercase tracking-[0.18em] text-cream/45 transition hover:text-cream/80">
            {p(t('Systemlogik', 'System logic', 'Logika sistema'), lang)}
          </a>
        </div>
      </div>
      <div className="absolute bottom-10 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 opacity-30">
        <div className="h-10 w-px bg-cream/40" />
        <span className="eyebrow text-[8px] tracking-[0.24em] text-cream">scroll</span>
      </div>
    </section>
  )
}

function Intro({ lang }: { lang: Lang }) {
  return (
    <section id="intro" className="mx-auto grid max-w-[1280px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10 md:py-28">
      <div className="md:col-span-5">
        <p className="eyebrow mb-5 text-brass">{p(intro.eyebrow, lang)}</p>
        <h2 className="display text-[clamp(2rem,4.5vw,4rem)] leading-[1.02] text-deep">{p(intro.title, lang)}</h2>
      </div>
      <div className="flex items-center md:col-span-7">
        <p className="max-w-2xl font-serif text-[clamp(1.15rem,2vw,1.65rem)] leading-[1.42] text-ink/72">{p(intro.body, lang)}</p>
      </div>
    </section>
  )
}

function EntityGrid({ lang }: { lang: Lang }) {
  return (
    <section id="areas" className="bg-deep px-6 py-20 text-cream md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-14 border-b border-cream/10 pb-8">
          <p className="eyebrow mb-4 text-[10px] tracking-[0.22em] text-brass">{p(t('Die fünf Bereiche', 'The five areas', 'Pet oblasti'), lang)}</p>
          <h2 className="display max-w-[16ch] text-[clamp(2rem,4vw,3.5rem)] leading-[1.04] text-cream">
            {p(t('Jede Einheit. Eine Rolle.', 'Each unit. One role.', 'Svaka jedinica. Jedna uloga.'), lang)}
          </h2>
        </div>
        <div className="grid gap-px bg-cream/8 md:grid-cols-2 lg:grid-cols-3">
          {entities.map((e) => {
            const Icon = e.icon
            const isBrand = e.type === 'brand'
            return (
              <div key={e.id} className="group flex flex-col gap-7 bg-deep p-8 transition-colors duration-300 hover:bg-ink/80 md:p-10">
                <div className="flex items-start justify-between">
                  <Icon className={`size-5 ${e.accentClass} opacity-75`} />
                  <span className={`border px-2.5 py-1 text-[8.5px] uppercase tracking-[0.16em] ${isBrand ? 'border-brass/25 text-brass/60' : 'border-cream/12 text-cream/38'}`}>
                    {p(e.typeBadge, lang)}
                  </span>
                </div>
                <div>
                  <h3 className="font-serif text-[1.9rem] leading-[1.02] text-cream md:text-[2.25rem]">{e.name}</h3>
                  <p className={`mt-2 text-[11px] uppercase tracking-[0.13em] ${e.accentClass} opacity-65`}>{p(e.tagline, lang)}</p>
                </div>
                <p className="text-[14px] leading-relaxed text-cream/52">{p(e.description, lang)}</p>
              </div>
            )
          })}
          <div className="flex flex-col justify-between gap-8 bg-brass/8 p-8 ring-1 ring-brass/20 md:p-10">
            <Globe className="size-5 text-brass opacity-75" />
            <div>
              <p className="eyebrow mb-3 text-[9px] tracking-[0.22em] text-brass/70">
                {p(t('Dachmarke · Ökosystem', 'Umbrella brand · Ecosystem', 'Krovni brend · Ekosistem'), lang)}
              </p>
              <h3 className="font-serif text-[2.25rem] leading-[1.02] text-cream">Montesphere</h3>
              <p className="mt-5 text-[14px] leading-relaxed text-cream/58">
                {p(t(
                  'Das strategische Dach – eine klare Gesamtvision, die alle Bereiche zu einem koordinierten System verbindet.',
                  'The strategic umbrella – a clear overall vision connecting all areas into one coordinated system.',
                  'Strateški krov – jasna sveobuhvatna vizija koja sve oblasti spaja u jedan koordinirani sistem.',
                ), lang)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function SystemFlow({ lang }: { lang: Lang }) {
  return (
    <section id="flow" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto max-w-[1280px]">
        <div className="mb-16 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow mb-5 text-brass">{p(t('Systemlogik', 'System logic', 'Logika sistema'), lang)}</p>
            <h2 className="display text-[clamp(2rem,4.5vw,4rem)] leading-[1.02] text-deep">
              {p(t('Wie die Welten zusammenhängen.', 'How the worlds connect.', 'Kako su svjetovi povezani.'), lang)}
            </h2>
          </div>
          <div className="flex items-center md:col-span-7">
            <p className="max-w-xl font-serif text-[clamp(1.1rem,1.9vw,1.5rem)] leading-[1.45] text-ink/62">
              {p(t(
                'Die Stärke des Modells liegt in der Verbindung der Bereiche. Ein Besucher wird abgeholt, baut Vertrauen auf und findet den richtigen nächsten Schritt – automatisch.',
                'The strength of the model lies in how areas connect. A visitor is drawn in, builds trust and finds the right next step – naturally.',
                'Snaga modela leži u povezanosti oblasti. Posjetilac biva privučen, gradi povjerenje i prirodno pronalazi pravi sljedeći korak.',
              ), lang)}
            </p>
          </div>
        </div>
        <div className="grid gap-px overflow-hidden bg-border/60 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.num} className="group bg-card p-8 transition-colors hover:bg-deep md:p-10">
              <p className="eyebrow mb-6 text-[10px] tracking-[0.22em] text-brass">{s.num}</p>
              <h3 className="font-serif text-[1.75rem] leading-[1.04] text-deep transition-colors group-hover:text-cream">{p(s.label, lang)}</h3>
              <p className="mt-5 text-[13.5px] leading-relaxed text-ink/55 transition-colors group-hover:text-cream/58">{p(s.body, lang)}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Closing({ lang }: { lang: Lang }) {
  return (
    <section id="contact" className="px-6 py-12 md:px-10 md:py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden bg-deep px-8 py-16 text-cream md:px-14 md:py-24">
        <div className="pointer-events-none absolute -right-20 -top-20 opacity-[0.05]">
          <div className="h-[480px] w-[480px] rounded-full border border-cream" />
          <div className="absolute left-10 top-10 h-[360px] w-[360px] rounded-full border border-cream" />
        </div>
        <div className="relative max-w-2xl">
          <p className="eyebrow mb-6 text-[10px] tracking-[0.24em] text-brass">Montesphere</p>
          <h2 className="display text-[clamp(2.25rem,5.6vw,4.5rem)] leading-[1.0] text-cream">{p(closing.title, lang)}</h2>
          <p className="mt-8 max-w-xl text-[15.5px] leading-relaxed text-cream/65">{p(closing.body, lang)}</p>
          <a href="mailto:info@montesphere.com"
            className="mt-10 inline-flex items-center gap-3 bg-cream px-7 py-3.5 text-[11px] uppercase tracking-[0.18em] text-deep transition hover:bg-brass">
            {p(closing.cta, lang)}
            <ArrowRight className="size-3.5" />
          </a>
        </div>
      </div>
    </section>
  )
}

function Footer({ lang }: { lang: Lang }) {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-border/60 bg-cream px-6 py-10 md:px-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <div className="flex items-center gap-2.5">
          <Globe className="size-4 text-brass" />
          <span className="font-serif text-[1rem] font-light text-deep">Montesphere</span>
        </div>
        <p className="text-[11px] uppercase tracking-[0.16em] text-ink/35">
          © {year} Montesphere — {p(t('Alle Rechte vorbehalten', 'All rights reserved', 'Sva prava zadržana'), lang)}
        </p>
        <div className="flex items-center gap-5 text-[10px] uppercase tracking-[0.18em] text-ink/40">
          {([['#ecosystem', nav.ecosystem], ['#areas', nav.companies], ['#contact', nav.contact]] as [string, Loc][]).map(([href, label]) => (
            <a key={href} href={href} className="transition hover:text-ink/80">{p(label, lang)}</a>
          ))}
        </div>
      </div>
    </footer>
  )
}