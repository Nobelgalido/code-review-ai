# Getting Your Free Google Gemini API Key

Google Gemini is **completely free** with generous limits - perfect for development and even production use!

## Step 1: Go to Google AI Studio

Visit [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

## Step 2: Sign In

- Sign in with your Google account
- Any Gmail account works

## Step 3: Create API Key

1. Click **"Get API key"** or **"Create API key"**
2. You'll see two options:
   - **Create API key in new project** (Recommended for new users)
   - **Create API key in existing project** (If you have a Google Cloud project)
3. Click **"Create API key in new project"**

## Step 4: Copy Your API Key

- Your API key will be displayed (starts with `AIza...`)
- Click the **copy** button
- **Important**: Save it somewhere safe!

Example format:
```
AIzaSyC-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

## Step 5: Add to .env.local

Open your `.env.local` file and add:

```env
GEMINI_API_KEY=AIzaSyC-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

That's it! You're done.

## Free Tier Limits (Very Generous!)

Gemini 1.5 Flash (what we're using):
- **15 requests per minute**
- **1 million tokens per day** (roughly 3,000+ code reviews!)
- **1,500 requests per day**

This is more than enough for:
- Development and testing
- Personal portfolio projects
- Even small production apps!

## Why Gemini is Great for This Project

✅ **Completely FREE** - No credit card required
✅ **Generous limits** - Way more than you'll use
✅ **Fast** - Flash model is optimized for speed
✅ **High quality** - Comparable to GPT-4 and Claude
✅ **No expiration** - Unlike trial credits

## Check Your Usage

You can monitor your API usage at:
[https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)

## Troubleshooting

**Can't create API key?**
- Make sure you're signed in with a Google account
- Try using an incognito window if you have issues
- Check that you're not in a restricted region

**API key not working?**
- Make sure there are no extra spaces when you paste it
- Verify it starts with `AIza`
- Check that `.env.local` has `GEMINI_API_KEY=` (not `ANTHROPIC_API_KEY=`)

## Cost Comparison

Just to show how good this is:

| Service | Free Tier | After Free |
|---------|-----------|------------|
| **Gemini 1.5 Flash** | ∞ (with rate limits) | Still FREE! |
| Anthropic Claude | $5 credit | ~$3-15 per million tokens |
| OpenAI GPT-4 | $5 credit | ~$30 per million tokens |

With Gemini, you don't need to worry about running out of credits!

## Next Steps

After adding your API key to `.env.local`:

1. Restart your dev server if it's running
2. Run `pnpm dev`
3. Test the code review feature!

---

**You're all set! Enjoy unlimited free AI code reviews!**
