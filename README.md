# IAmTheAgency Site

A production-ready **Next.js 14** website for discovering micro-grants, startup credits, and community resources for bootstrapped Black women founders. All CTAs lead to **Skool** community membership.

## Features

- 🎯 **Grants Database** - Filterable/searchable grant opportunities with detail pages
- 💳 **Startup Credits** - Curated list of $500K+ in available credits
- 🧠 **Grant Match Quiz** - 5-step quiz with email gate and personalized recommendations
- 🎥 **Live Workshops** - Event page with countdown timer and replay gating
- 📊 **Analytics** - PostHog integration for tracking and insights
- 🔗 **UTM Tracking** - Automatic UTM parameter persistence across sessions
- ♿ **Accessible** - Semantic HTML, ARIA labels, keyboard navigation
- 📱 **Responsive** - Mobile-first design with Tailwind CSS
- 🚀 **SEO Optimized** - Meta tags, sitemap, robots.txt, Open Graph

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Analytics:** PostHog
- **Deployment:** Vercel (recommended)
- **Node Version:** 20

## Getting Started

### Prerequisites

- Node.js 20 (use nvm: `nvm install 20 && nvm use`)
- npm (included with Node)
- Git

### Quick Start

#### 1. First-Time Setup

Run the automated setup script:

```bash
chmod +x bin/*.sh
./bin/first_run.sh
```

This will:
- Check/install Node 20 via nvm
- Install dependencies
- Copy `.env.local.example` → `.env.local`

#### 2. Configure Environment

Edit `.env.local` with your actual values:

```env
NEXT_PUBLIC_SKOOL_JOIN_URL=https://www.skool.com/your-community-join-link
NEXT_PUBLIC_POSTHOG_KEY=phc_your_key
SITE_URL=http://localhost:3000
```

#### 3. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Manual Setup (Alternative)

If you prefer to set up manually:

```bash
# 1. Use Node 20
nvm use

# 2. Install dependencies
npm install

# 3. Copy environment file
cp .env.local.example .env.local

# 4. Edit .env.local with your values
# (use your favorite editor)

# 5. Run dev server
npm run dev
```

## Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript compiler check
npm run verify-env # Verify environment variables
```

## Project Structure

```
iamtheagency-site/
├── app/                    # Next.js App Router pages
│   ├── credits/           # Startup credits page
│   ├── grants/            # Grants list + detail pages
│   │   └── [slug]/        # Dynamic grant detail
│   ├── live/              # Live workshop page
│   ├── quiz/              # Grant match quiz
│   ├── skool/             # Skool community benefits
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Landing page
│   ├── globals.css        # Global styles
│   ├── robots.ts          # SEO robots.txt
│   └── sitemap.ts         # SEO sitemap
├── components/            # React components
│   ├── ui/                # Reusable UI components
│   ├── CtaJoinSkool.tsx   # Main CTA component
│   ├── Footer.tsx         # Site footer
│   ├── Navbar.tsx         # Site navigation
│   └── PostHogProvider.tsx # Analytics provider
├── content/               # File-based content
│   ├── credits/           # Credit programs (JSON)
│   └── grants/            # Grant opportunities (JSON)
├── lib/                   # Utilities and helpers
│   ├── data.ts            # Data loading functions
│   ├── posthog.ts         # PostHog setup
│   ├── quiz.ts            # Quiz matching logic
│   └── utm.ts             # UTM tracking
├── bin/                   # Bash scripts
│   ├── first_run.sh       # First-time setup
│   └── init_repo.sh       # Git initialization
├── scripts/               # Node scripts
│   └── verify-env.ts      # Environment verification
├── .devcontainer/         # VS Code devcontainer
├── .github/workflows/     # GitHub Actions CI
├── .nvmrc                 # Node version
├── .editorconfig          # Editor configuration
├── .gitignore             # Git ignore rules
├── env.mjs                # Environment validation
├── next.config.mjs        # Next.js configuration
├── tailwind.config.ts     # Tailwind configuration
├── tsconfig.json          # TypeScript configuration
└── package.json           # Dependencies
```

## Adding Content

### Add a New Grant

Create a JSON file in `content/grants/`:

```json
{
  "slug": "example-grant",
  "title": "Example Grant",
  "amount": "$10,000",
  "deadline": "2025-12-31",
  "eligibility": ["Woman-owned", "US-based"],
  "region": "United States",
  "link": "https://example.com/grant",
  "notes": "Brief description...",
  "tags": ["women-owned", "monthly"],
  "description": "Full description...",
  "howToQualify": ["Requirement 1", "Requirement 2"],
  "howToApply": ["Step 1", "Step 2"],
  "timeline": "Timeline details...",
  "tips": ["Tip 1", "Tip 2"]
}
```

### Add a New Credit

Create a JSON file in `content/credits/`:

```json
{
  "slug": "example-credit",
  "program": "Example Credits",
  "value_usd": 50000,
  "vendor_category": "Cloud Infrastructure",
  "link": "https://example.com/credits",
  "requirements": "Early-stage startup",
  "duration": "1 year",
  "notes": "Description of the credit program",
  "tags": ["cloud", "startup"]
}
```

## Post-Generation Commands

### Initialize Git Repository

```bash
# Initialize git, commit, and prepare for GitHub
./bin/init_repo.sh
```

### Push to GitHub

First, create a new repository on GitHub, then:

```bash
# Replace with your actual repo URL
./bin/init_repo.sh https://github.com/USERNAME/iamtheagency-site.git
```

### Tag First Release

```bash
git tag v0.1.0
git push --tags
```

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Add environment variables:
   - `NEXT_PUBLIC_SKOOL_JOIN_URL`
   - `NEXT_PUBLIC_POSTHOG_KEY`
   - `SITE_URL` (your production URL)
5. Deploy

Or use the Vercel CLI:

```bash
npm i -g vercel
vercel
```

### Environment Variables in Production

Make sure to set these in your hosting platform:

- `NEXT_PUBLIC_SKOOL_JOIN_URL` - Your Skool community join URL
- `NEXT_PUBLIC_POSTHOG_KEY` - Your PostHog API key
- `SITE_URL` - Your production domain (e.g., `https://iamtheagency.com`)

## Development with VS Code

This project includes:

- **VS Code settings** - Auto-format on save with Prettier
- **Devcontainer** - Full dev environment in Docker
- **Recommended extensions** - Prettier, ESLint, Tailwind CSS

To use the devcontainer:

1. Install the "Dev Containers" extension
2. Open Command Palette: "Dev Containers: Reopen in Container"
3. Wait for container to build and install dependencies

## CI/CD

GitHub Actions CI runs on every push:

- ✅ ESLint
- ✅ TypeScript type checking
- ✅ Production build test

See `.github/workflows/ci.yml` for configuration.

## Analytics & Tracking

### PostHog Events

The site tracks these events:

- `$pageview` - Automatic page views
- `cta_click` - CTA button clicks (with placement)
- `quiz_completed` - Quiz submissions
- `email_captured` - Email captures (quiz, workshop)
- `workshop_registration` - Workshop registrations

### UTM Parameters

UTM parameters are automatically:

1. Captured from incoming URLs
2. Persisted in sessionStorage
3. Appended to all Skool CTA links

## Customization

### Colors

Edit `tailwind.config.ts` to change the color scheme:

```ts
colors: {
  primary: { /* your colors */ },
  secondary: { /* your colors */ },
}
```

### CTA Labels

Update default CTA text in `components/CtaJoinSkool.tsx`:

```tsx
label = 'Join Skool — $9/mo'
```

### Branding

- Logo/name: Update `components/Navbar.tsx`
- Footer: Edit `components/Footer.tsx`
- Metadata: Edit `app/layout.tsx`

## Troubleshooting

### Build fails with "Invalid environment variables"

Make sure `.env.local` exists and has all required variables. Run:

```bash
npm run verify-env
```

### PostHog not tracking

Check that:
1. `NEXT_PUBLIC_POSTHOG_KEY` is set correctly
2. You're not in development mode (PostHog is disabled in dev)
3. You've deployed to production or set `NODE_ENV=production`

### Grants/Credits not showing

Verify JSON files in `content/grants/` and `content/credits/` are valid JSON.

## License

Proprietary - All rights reserved

## Support

For issues or questions:

1. Check this README
2. Review the code comments
3. Open an issue on GitHub

---

Built with ❤️ for Black women founders
