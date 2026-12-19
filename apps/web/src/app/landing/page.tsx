export const metadata = {
  title: 'AI Freight Manager | TMS + CRM dla spedycji',
  description: 'AI-powered TMS i CRM dla małych biur spedycyjnych. Automatyzuj dispatch, optymalizuj marże, zarządzaj flotą. Wypróbuj za darmo.',
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-dark-bg">
      <nav className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-dark-border bg-white/80 dark:bg-dark-card/80 backdrop-blur">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-lg">
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>
            </div>
            <span className="font-bold text-xl text-slate-900 dark:text-white">AI Freight Manager</span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-slate-300">
            <a href="#features" className="hover:text-primary">Funkcje</a>
            <a href="#pricing" className="hover:text-primary">Cennik</a>
            <a href="#how-it-works" className="hover:text-primary">Jak działa</a>
            <a href="#pilot" className="hover:text-primary">Pilot EM Truck</a>
          </div>
          <div className="flex items-center gap-3">
            <a href="/auth/login" className="text-sm font-medium text-slate-600 dark:text-slate-300">Zaloguj się</a>
            <a href="/auth/register" className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors text-sm font-medium">Wypróbuj za darmo</a>
          </div>
        </div>
      </nav>

      <section className="pt-20 pb-16 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight">
            Cyfrowy dyspozytor dla<span className="text-primary block"> Twojej spedycji</span>
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto">
            TMS + CRM z AI dla małych biur spedycyjnych (1–10 dispatcherów). Zarządzaj zleceniami, przewoźnikami, flotą i ofertami w jednym miejscu. AI pomaga w negocjacjach stawek i znajdowaniu ładunków powrotnych.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/auth/register" className="px-8 py-4 bg-primary text-white rounded-xl text-lg font-medium hover:bg-primary/90 transition-colors">Zacznij za darmo</a>
            <a href="#features" className="px-8 py-4 border border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card text-slate-900 dark:text-white rounded-xl text-lg font-medium hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">Zobacz demo</a>
          </div>
        </div>
      </section>

      <section id="features" className="py-16 px-6 bg-white dark:bg-dark-card">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Wszystko, czego potrzebuje spedycja</h2>
            <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">Kompletna platforma od pozyskania leadu po fakturę i POD</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[{
              icon: Truck,
              title: 'Zlecenia FTL',
              desc: 'Pełny cykl życia zlecenia: od publikacji do POD. Kalkulator marży w czasie rzeczywistym.'
            }, {
              icon: Users,
              title: 'CRM i oferty',
              desc: 'Kanban ofert (NEW→WON), kontakty, zadania follow-up, historia aktywności.'
            }, {
              icon: Truck,
              title: 'Flota i przydziały',
              desc: 'Kalendarz pojazdów i kierowców, unikanie konfliktów, śledzenie dostępności.'
            }, {
              icon: MapPin,
              title: 'Mapa i trasy',
              desc: 'Integracja z OSRM — wyliczanie tras, kosztów paliwa i opłat drogowych.'
            }, {
              icon: TrendingUp,
              title: 'AI Dispatcher',
              desc: 'Parsowanie emaili, wyszukiwanie ładunków, matchowanie przewoźników, negocjacje.'
            }, {
              icon: TrendingUp,
              title: 'Compliance Gate',
              desc: 'Automatyczna blokada zleceń do przewoźników z wygasłymi ubezpieczeniami lub uprawnieniami.'
            }].map((f, i) => (
              <div key={i} className="p-6 rounded-xl border border-slate-200 dark:border-dark-border hover:shadow-md transition-colors">
                <div className="w-10 h-10 rounded-lg bg-primary/10 text-primary flex items-center justify-center mb-4">
                  <f.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold text-slate-900 dark:text-white mb-2">{f.title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-400">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="py-16 px-6 bg-slate-50 dark:bg-dark-bg">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Prosty cennik</h2>
            <p className="text-slate-600 dark:text-slate-400">Płać tylko za to, co używasz. Brak ukrytych opłat.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {[{
              name: 'Starter',
              price: '299 zł',
              period: '/ miesiąc',
              desc: 'Dla małych biur spedycyjnych',
              features: ['Do 5 użytkowników', 'Nieograniczone zlecenia', 'Kalkulator marży', 'AI dispatcher (podstawowy)', 'E-mail support'],
              highlighted: false
            }, {
              name: 'Profesjonalny',
              price: '599 zł',
              period: '/ miesiąc',
              desc: 'Dla rozwijających się spedycji',
              features: ['Do 20 użytkowników', 'Nieograniczone zlecenia', 'Kalkulator marży', 'AI Dispatcher (pełny)', 'Compliance Gate', 'Integracje (Trans.eu, TIMOCOM)', 'Priorytetowy support'],
              highlighted: true
            }, {
              name: 'Enterprise',
              price: 'Indywidualny',
              period: '',
              desc: 'Dla dużych firm transportowych',
              features: ['Nieograniczeni użytkownicy', 'Wszystkie funkcje', 'Dedykowany menedżer', 'API i webhooki', 'SSO i audit log', 'Wdrożenie i szkolenie'],
              highlighted: false
            }].map((p, i) => (
              <div key={i} className={`p-8 rounded-2xl border ${p.highlighted ? 'border-primary bg-primary/5' : 'border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card'} relative`}>
                {p.highlighted && <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">Najpopularniejszy</div>}
                <h3 className="font-semibold text-slate-900 dark:text-white">{p.name}</h3>
                <div className="flex items-baseline gap-2 mt-2 mb-6">
                  <span className="text-3xl font-bold text-slate-900 dark:text-white">{p.price}</span>
                  <span className="text-slate-500 dark:text-slate-400">{p.period}</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">{p.desc}</p>
                <ul className="space-y-3 mb-8">
                  {p.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm">
                      <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <Button className={`w-full ${p.highlighted ? 'bg-primary text-white' : 'bg-white dark:bg-dark-card border border-slate-200 dark:border-dark-border text-slate-900 dark:text-white'}`}>
                  {p.highlighted ? 'Zacznij bezpłatny okres próbny' : 'Skontaktuj się'}
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pilot" className="py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-primary to-primary/90 rounded-2xl p-8 md:p-12 text-white">
            <h2 className="text-3xl font-bold mb-4">Pilot: EM Truck Sp. z o.o.</h2>
            <p className="text-primary/20 mb-8">Stacja kontroli pojazdów + spedycja FTL Polska/Europa</p>
            <div className="grid md:grid-cols-3 gap-6 text-primary/100">
              <div>
                <div className="text-2xl font-bold">5–20</div>
                <div className="text-sm opacity-90">dispatcherów w zespole</div>
              </div>
              <div>
                <div className="text-2xl font-bold">FTL</div>
                <div className="text-sm opacity-90">Polska i Europa</div>
              </div>
              <div>
                <div className="text-2xl font-bold">Własna flota</div>
                <div className="text-sm opacity-90">+ stabilni przewoźnicy</div>
              </div>
            </div>
            <div className="mt-8 flex justify-center">
              <Button className="bg-white text-primary text-lg font-medium px-8 py-3 rounded-xl hover:bg-primary/10">Zobacz jak EM Truck korzysta z platformy</Button>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 dark:border-dark-border bg-white dark:bg-dark-card py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="p-2 bg-primary rounded-lg">
              <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"/></svg>
            </div>
            <span className="font-bold text-slate-900 dark:text-white">AI Freight Manager</span>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400">© 2026 AI Freight Manager. Wszystkie prawa zastrzeżone.</p>
        </div>
      </footer>
    </div>
  )
}