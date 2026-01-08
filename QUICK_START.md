# Quick Start - Code Review AI

## What You Need to Do Next

### 1. Set Up Services (Required)

You need accounts and API keys from these three services:

#### Clerk (Authentication)
- Sign up: https://clerk.com
- Create app → Copy API keys
- Configure paths: sign-in = `/sign-in`, sign-up = `/sign-up`

#### Supabase (Database)
- Sign up: https://supabase.com
- Create project → Copy URL and keys
- Run SQL from `supabase/schema.sql` in SQL Editor

#### Google Gemini (AI) - **100% FREE!**
- Sign up: https://aistudio.google.com/app/apikey
- Sign in with Google account
- Create API key → Copy it (starts with AIza...)

### 2. Add Keys to `.env.local`

Open `.env.local` and fill in:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
GEMINI_API_KEY=AIza...
```

### 3. Run It

```bash
pnpm dev
```

Visit http://localhost:3000

## Project Overview

**What it does**: AI-powered code review tool that finds security issues, performance problems, and suggests improvements.

**Tech Stack**:
- Next.js 15 + TypeScript
- Clerk (Auth)
- Supabase (Database)
- Google Gemini AI (Code Analysis - FREE!)
- Tailwind CSS
- Monaco Editor

**Key Features**:
- Multi-language support (JS, TS, Python, Java, Go, Rust, etc.)
- Security vulnerability detection
- Performance optimization suggestions
- Review history tracking
- Rate limiting (5 free reviews/day)

## File Structure

```
src/
├── app/
│   ├── api/review/          → AI code review endpoint
│   ├── api/reviews/         → Get review history
│   ├── review/              → Main review page
│   ├── dashboard/           → History page
│   └── page.tsx             → Landing page
├── components/features/     → Code editor, issue cards
├── lib/
│   ├── ai-service.ts        → Google Gemini API integration
│   ├── rate-limit.ts        → Usage limits
│   └── supabase.ts          → Database client
└── types/index.ts           → TypeScript types
```

## Commands

```bash
pnpm dev          # Run dev server
pnpm build        # Build for production
pnpm start        # Run production build
pnpm format       # Format code with Prettier
pnpm type-check   # Check TypeScript
```

## Common Issues

**Can't sign in?**
- Check Clerk keys in `.env.local`
- Verify redirect URLs in Clerk dashboard

**Database errors?**
- Run `supabase/schema.sql` in Supabase SQL Editor
- Check Supabase URL and keys

**AI not working?**
- Verify Gemini API key (starts with AIza...)
- Check you're signed in to Google AI Studio
- Gemini is 100% FREE - no credits needed!

**Rate limit hit?**
- Free tier: 5 reviews/day
- Resets at midnight UTC
- Upgrade logic ready in code

## Deploy to Vercel

1. Push to GitHub
2. Import on Vercel
3. Add all env vars
4. Deploy!

## Why This Is Great for Your Portfolio

✅ **Production-Ready**: Rate limiting, auth, database with RLS
✅ **Modern Stack**: Next.js 15, TypeScript, latest best practices
✅ **AI Integration**: Shows you can work with AI APIs
✅ **Full-Stack**: Frontend, backend, database, auth
✅ **Clean Code**: TypeScript, Zod validation, proper error handling
✅ **Scalable**: Serverless, PostgreSQL, proper indexing

## Customization Ideas

- Add GitHub integration for PR reviews
- Add more languages
- Create VSCode extension
- Add team features
- Add payment with Stripe (Pro tier is ready!)
- Add custom review rules
- Add batch file upload

## Portfolio Talking Points

**During interviews, you can say:**

"I built an AI-powered code review SaaS that analyzes code for security vulnerabilities, performance issues, and best practices. It uses Google Gemini AI for analysis, Clerk for authentication, and Supabase for the database with Row Level Security. I implemented production-grade rate limiting, proper error handling, and deployed it to Vercel. It supports 10 programming languages and includes a Monaco code editor for the best UX."

**Technical highlights to mention:**
- Next.js 15 App Router with server components
- TypeScript for type safety
- Zod for runtime validation
- Row Level Security in PostgreSQL
- Rate limiting strategy
- Error handling and edge cases
- Clean architecture with separation of concerns

## What's Already Production-Ready

✅ Authentication (Clerk)
✅ Database with RLS (Supabase)
✅ Rate limiting
✅ Error handling
✅ Input validation
✅ TypeScript throughout
✅ Responsive design
✅ API routes
✅ User dashboard

## Get Help

- Full setup: See `SETUP_GUIDE.md`
- Details: See `README.md`
- Stuck? Check browser console and server logs

---

**You're ready to build! Follow steps 1-3 above and you'll be running in 15 minutes.**
