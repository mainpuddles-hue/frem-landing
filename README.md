# Frem Landing Page

**Frem** — Pohjolan paikallisten tapahtumien alusta. Pikkujärjestäjien event-stack joka täydentää Instagramia.

## Validation Gate

**Tavoite:** 1 000+ waitlist-rekisteröitynyttä Helsingistä 30 päivässä.
- Yli 1 000 → jatka MVP-rakentamiseen
- Alle 1 000 → pivot

**Dashboard:** `/admin` (salasanasuojattu)

## Tech Stack

- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS** (monochrome design tokens)
- **next-intl** (FI primary, EN fallback)
- **Supabase** (waitlist data)
- **Resend** (confirmation emails)
- **Plausible Analytics** (GDPR-compliant)
- **Vercel Analytics** (Web Vitals)
- **Lucide React** (icons)

## Local Development

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.local.example .env.local
# Fill in your Supabase, Resend, and other keys

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key |
| `RESEND_API_KEY` | Resend API key for emails |
| `NEXT_PUBLIC_PLAUSIBLE_DOMAIN` | Plausible domain (e.g. `frem.events`) |
| `NEXT_PUBLIC_HERO_VARIANT` | Hero A/B test variant (`A` or `B`) |
| `NEXT_PUBLIC_ADMIN_PASSWORD` | Admin dashboard password |
| `CAL_COM_USERNAME` | Cal.com username for organizer calls |

## Supabase Setup

Create a new Supabase project (`frem-landing`) and run the migration:

```sql
create table organizer_waitlist (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  organizer_type text not null,
  events_per_month text not null,
  city text not null,
  organization_name text,
  wants_call boolean default false,
  created_at timestamptz default now(),
  source text default 'landing',
  utm_source text,
  utm_medium text,
  utm_campaign text
);

create table attendee_waitlist (
  id uuid default gen_random_uuid() primary key,
  email text not null unique,
  city text not null,
  interested_categories text[],
  created_at timestamptz default now(),
  source text default 'landing',
  utm_source text,
  utm_medium text,
  utm_campaign text
);

alter table organizer_waitlist enable row level security;
alter table attendee_waitlist enable row level security;

create policy "Allow anon insert organizer" on organizer_waitlist
  for insert to anon with check (true);
create policy "Allow anon insert attendee" on attendee_waitlist
  for insert to anon with check (true);
```

## Deployment

1. Connect repo to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy: `git push origin main`
4. Custom domain: `frem.events` (or fallback)

## Pages

| Path | Description |
|---|---|
| `/` | Homepage — hero, problem, how it works, why Frem, audiences, FAQ, waitlist |
| `/jarjestajille` | B2B pitch for organizers + Cal.com booking |
| `/info` | Team, story, contact |
| `/privacy` | GDPR privacy policy |
| `/admin` | Validation dashboard (password-protected) |

## Localization

- Finnish (`/fi/`) — default
- English (`/en/`)

Messages are in `messages/fi.json` and `messages/en.json`.

## Roadmap

1. **Now:** Landing page + waitlist validation (30 days)
2. **If validated:** MVP development (organizer profiles, event listings, ticketing)
3. **Fall 2026:** Helsinki beta launch
4. **Early 2027:** Stockholm expansion
5. **2027:** Nordic expansion, then DACH
