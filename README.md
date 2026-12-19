# 🚛 AI Freight Manager — TMS + CRM dla spedycji (Micro-SaaS)

Platforma SaaS dla małych biur spedycyjnych (1–10 dispatcherów) z AI jako cyfrowym dyspozytorem.
**Kombinacja:** `wearewarp/warp-tools` + `LoadFlow` + `LoadPilot` + własny AI Freight Manager.

## 📋 Struktura projektu

```
freight-micro-saas/
├── packages/
│   ├── shared-types/     # Wspólne typy TypeScript (domain model)
│   ├── db/               # Prisma schema + klient DB
│   ├── api-client/       # Klient HTTP dla frontendu
│   └── ui-components/    # Komponenty UI (shadcn-style)
├── apps/
│   ├── web/              # Next.js 14 frontend
│   ├── api/              # FastAPI backend
│   └── lead-gen/         # n8n workflowi generowania leadów
├── docker-compose.yml    # n8n + Postgres + Ollama (lokalnie)
└── .env.example          # Zmienne środowiskowe
```

## 🎯 Dwie ścieżki monetizacji (A + C)

### Ścieżka A: Freight Micro-SaaS
Sprzedajemy oprogramowanie TMS/CRM dla małych brokerów spedycyjnych.
- **Cena:** 299–599 zł/mc per firma
- **Produkt:** Dashboard, zlecenia, przewoźnicy, klienci, oferty (Kanban), zadania, przydziały floty, AI Dispatcher, compliance gate

### Ścieżka C: Lead Gen as a Service → SaaS
Sprzedajemy usługę dostarczania skwalifikowanych leadów dla branży TSL.
- **Cena:** 2000–5000 zł/mc za 50–100 leadów
- **Produkt:** n8n workflow → Apollo → enrichment → nasz API → cold outreach → konwersja na deal
- **Ewolucja:** Usługa → Micro-SaaS (Lead Gen Dashboard dla agencji B2B)

## 🚀 Szybki start (lokalnie, $0 kosztów)

### 1. Sklonuj repo
```bash
git clone https://github.com/TWÓJ-UŻYTKOWNIK/freight-micro-saas.git
cd freight-micro-saas
```

### 2. Uruchom infrastrukturę (Docker)
```bash
docker-compose up -d
```
Uruchamia: **n8n** (port 5678), **PostgreSQL** (port 5432), **Ollama** (port 11434)

### 3. Pobierz modele AI
```bash
docker exec -it ollama ollama pull qwen2.5:7b
docker exec -it ollama ollama pull llama3.1:8b
```

### 4. Backend (FastAPI)
```bash
cd apps/api
cp .env.example .env
# Edytuj .env: DATABASE_URL, JWT_SECRET
pip install -r requirements.txt
prisma generate  # z packages/db
prisma db push   # z packages/db
uvicorn app.main:app --reload --port 8000
```

### 5. Frontend (Next.js)
```bash
cd apps/web
cp .env.local.example .env.local  # lub użyj istniejącego
npm install
npm run dev
```
Frontend: http://localhost:3000  
Backend: http://localhost:8000  
n8n: http://localhost:5678

### 6. Konto demo
Po uruchomieniu i seedzie bazy:
- **Email:** admin@emtruck.pl
- **Hasło:** demo123456
- **Firma:** EM Truck Sp. z o.o.

## 📊 Co zawiera MVP

| Moduł | Funkcje | Źródło kodu |
|-------|---------|-------------|
| **Dashboard** | KPI, wykresy przychodu/marży, alerty, AI Insights | Własny + warp-tools |
| **Zlecenia (Loads)** | Pełny cykl życia (10 stanów), kalkulator marży, źródła | LoadFlow + AI Freight Manager |
| **Przewoźnicy (Carriers)** | CRM, compliance gate, ubezpieczenia, uprawnienia | LoadFlow (blokada nielegalnych) |
| **Klienci (CRM)** | Kontakty, aktywności, zadania, historia | AI Freight Manager |
| **Oferty (Deals)** | Kanban pipeline (NEW→WON/LOST), konwersja na zlecenie | AI Freight Manager |
| **Zadania (Tasks)** | Follow-up, priorytety, kalendarz, przeterminowane | AI Freight Manager |
| **Przydziały (Assignments)** | Kalendarz pojazdów/kierowców, unikanie konfliktów | LoadPilot + AI Freight Manager |
| **Flota** | Pojazdy, kierowcy, ADR, inspekcje, ubezpieczenia | Własny + warp-tools |
| **Finanse** | Faktury (KSeF), płatności, marża, raporty | Własny + warp-tools |
| **Mapa/Trasy** | OSRM routing, geometria, koszty paliwa i opłat | AI Freight Manager |
| **AI Dispatcher** | Parse emaili, hunting ładunków, match carrier, negocjacje | LoadPilot + Ollama |
| **Lead Gen** | n8n workflow: Apollo → enrich → CRM → outreach | Własny (Path C) |

## 💰 Model przychodowy

| Etap | Produkt | Cena | Klienci | MRR |
|------|---------|------|---------|-----|
| **Tydzień 1-2** | Lead Gen jako usługa | 2000–5000 zł/mc | 1-3 | 4-15k zł |
| **Miesiąc 2-3** | Freight Micro-SaaS | 299–599 zł/mc | 5-10 | 1.5-6k zł |
| **Miesiąc 4-6** | Platforma kompletna | 599–1299 zł/mc | 20-50 | 12-65k zł |

**Koszt infrastruktury na start: 0 zł** (Neon free, Vercel free, Ollama lokalnie, Groq free tier)

## 🛠 Stos technologiczny

| Warstwa | Technologia | Koszt |
|----------|-------------|-------|
| Frontend | Next.js 14, React 18, Tailwind, shadcn-ui | Vercel Free |
| Backend | FastAPI, Python 3.11 | Railway/Render Free |
| Baza | PostgreSQL (Neon) | Free (0.5 GB) |
| ORM | Prisma | Darmowe |
| Auth | JWT + bcrypt | Własne |
| Płatności | Paddle (MoR) | 5% + 0.5$ od sprzedaży |
| AI | Ollama (lokalnie) + Groq (fallback) | 0 zł / darmowy tier |
| Automatyzacja | n8n (self-hosted) | 0 zł |
| Lead Gen | Apollo (free tier) + LinkedIn | 0 zł start |

## 📈 Plan wdrożenia (8 tygodni)

| Tydzień | Cel | Dostarczalne |
|---------|-----|--------------|
| 1 | Walidacja problemu | 10 rozmów z potencjalnymi klientami, lista bolączek |
| 2 | MVP lead generation | n8n + Apollo, pierwszy płący klient usługi |
| 3 | MVP TMS core | Zlecenia, przewoźnicy, compliance, dashboard |
| 4 | CRM + AI | Klienci, oferty (Kanban), AI parse email |
| 5 | Flota i trasy | Pojazdy, kierowcy, OSRM routing, kalkulator marży |
| 6 | Finanse | Faktury, KSeF, płatności, Paddle |
| 7 | Testy z pilotem (EM Truck) | Feedback, iteracja, case study |
| 8 | Launch | Landing page, Paddle checkout, pierwszy SaaS klient |

## 🏆 Zalety konkurencyjne

1. **Znajomość branży** — 14 lat B2B sales, zna się na procesach spedycyjnych
2. **Pilot EM Truck** — prawdziwa firma, dane testowe, referencja
3. **Kod open source** — fork gotowych modułów (warp-tools, LoadFlow, LoadPilot)
4. **0 zł infrastruktura** — można zacząć od zaraz bez inwestycji
5. **Dwa strumienie przychodu** — SaaS + usługa lead gen

## 📞 Kontakt

Pilot: EM Truck Sp. z o.o. (stacja kontroli pojazdów + spedycja FTL)
Repo: https://github.com/TWÓJ-UŻYTKOWNIK/freight-micro-saas