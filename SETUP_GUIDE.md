# Setup Guide - Code Review AI

This guide will walk you through setting up the Code Review AI application from scratch.

## Step 1: Install Dependencies

You should have already run:

```bash
pnpm install
```

## Step 2: Set Up Clerk Authentication

### 2.1 Create a Clerk Account

1. Go to [https://clerk.com](https://clerk.com)
2. Sign up for a free account
3. Create a new application

### 2.2 Get API Keys

1. In your Clerk dashboard, go to "API Keys"
2. Copy the **Publishable Key** and **Secret Key**
3. Add them to `.env.local`:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
```

### 2.3 Configure Redirect URLs

1. In Clerk dashboard, go to "Paths"
2. Set the following:
   - Sign-in path: `/sign-in`
   - Sign-up path: `/sign-up`
   - Home URL: `/review`
   - After sign-in URL: `/review`
   - After sign-up URL: `/review`

## Step 3: Set Up Supabase Database

### 3.1 Create a Supabase Project

1. Go to [https://supabase.com](https://supabase.com)
2. Sign up for a free account
3. Click "New Project"
4. Choose organization and give it a name
5. Set a strong database password
6. Choose a region close to you
7. Click "Create new project"

### 3.2 Get API Keys

1. Go to "Project Settings" > "API"
2. Copy:
   - **Project URL** (under Project URL)
   - **anon/public key** (under Project API keys)
   - **service_role key** (under Project API keys - keep this secret!)

3. Add them to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...
```

### 3.3 Run Database Schema

1. In Supabase dashboard, go to "SQL Editor"
2. Click "New query"
3. Copy the entire contents of `supabase/schema.sql`
4. Paste into the SQL editor
5. Click "Run" to execute the schema

This creates:
- `users` table
- `code_reviews` table
- Indexes for performance
- Row Level Security policies
- Triggers for automatic timestamps

## Step 4: Get Google Gemini API Key (FREE!)

### 4.1 Go to Google AI Studio

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account (any Gmail works)

### 4.2 Create API Key

1. Click **"Create API key"** or **"Get API key"**
2. Choose **"Create API key in new project"**
3. Your API key will be displayed (starts with `AIza...`)
4. Click the copy button to copy it

### 4.3 Add to Environment

Add to `.env.local`:

```env
GEMINI_API_KEY=AIzaSyC-xxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

**Note**: Gemini is 100% FREE with generous limits (1,500 requests/day). No credit card needed!

## Step 5: Verify Environment Variables

Your `.env.local` should now look like this:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbG...
SUPABASE_SERVICE_ROLE_KEY=eyJhbG...

# Google Gemini AI (FREE)
GEMINI_API_KEY=AIzaSyC-...

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
NODE_ENV=development

# Rate Limiting (Free tier)
FREE_TIER_DAILY_LIMIT=5
PRO_TIER_DAILY_LIMIT=100
```

## Step 6: Test the Application

### 6.1 Start Development Server

```bash
pnpm dev
```

### 6.2 Test Features

1. **Landing Page**: Open [http://localhost:3000](http://localhost:3000)
   - Should see the landing page with "Get Started" button

2. **Sign Up**: Click "Get Started"
   - Clerk sign-up modal should appear
   - Create an account with email/password or social auth

3. **Code Review**: After sign-in, you should be redirected to `/review`
   - Select a language (e.g., JavaScript)
   - Paste some code
   - Click "Review Code"
   - Should see AI analysis results

4. **Dashboard**: Click "History" in navigation
   - Should see your review history

## Step 7: Deploy to Vercel (Optional)

### 7.1 Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/your-username/code-review-ai.git
git push -u origin main
```

### 7.2 Deploy to Vercel

1. Go to [https://vercel.com](https://vercel.com)
2. Sign in with GitHub
3. Click "New Project"
4. Import your repository
5. Add all environment variables from `.env.local`
6. Click "Deploy"

### 7.3 Update Clerk URLs

After deployment, update Clerk settings:
- Home URL: `https://your-app.vercel.app/review`
- Sign-in URL: `https://your-app.vercel.app/sign-in`
- Sign-up URL: `https://your-app.vercel.app/sign-up`

## Troubleshooting

### Build Errors

**Error**: "Missing environment variables"
- Make sure all variables are in `.env.local`
- Restart the dev server after adding variables

**Error**: Clerk authentication not working
- Check that redirect URLs are configured correctly
- Make sure you're using the correct API keys

### Database Issues

**Error**: "Failed to fetch user data"
- Verify Supabase URL and keys are correct
- Check that the schema was run successfully
- Go to Supabase > Table Editor to verify tables exist

**Error**: "Row Level Security" issues
- Make sure you ran the complete schema including RLS policies
- Verify that Clerk user ID is being passed correctly

### AI Service Issues

**Error**: "Failed to analyze code"
- Check that your Gemini API key is valid (starts with AIza...)
- Verify you're signed in to Google AI Studio
- Gemini is FREE - no credits needed!
- Check the browser console for detailed error messages

**Error**: Rate limit exceeded
- Free tier is limited to 5 reviews per day
- Daily limit resets at midnight UTC
- Check the `users` table in Supabase to see your current count

## Next Steps

Once everything is working:

1. Customize the landing page with your own branding
2. Adjust rate limits in `.env.local` as needed
3. Add more features from the "Future Enhancements" list in README
4. Share with friends and get feedback
5. Add to your portfolio!

## Support

If you encounter issues:
1. Check the browser console for errors
2. Check the terminal/server logs
3. Review this setup guide again
4. Check the Clerk, Supabase, and Google AI documentation

## Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Clerk Documentation](https://clerk.com/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Google Gemini API Documentation](https://ai.google.dev/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
