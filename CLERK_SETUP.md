# Clerk Authentication Setup Guide

## Step 1: Create Clerk Account & Project

1. Go to https://clerk.com
2. Sign up for a free account
3. Create a new application

## Step 2: Get Your Clerk Publishable Key

1. In Clerk Dashboard, go to **API Keys**
2. Copy your **Publishable Key** (starts with `pk_`)
3. This is the key you'll use in .env.local

## Step 3: Update .env.local

Replace the placeholder with your actual Clerk Publishable Key:

```dotenv
# Clerk Configuration
VITE_CLERK_PUBLISHABLE_KEY=pk_your_actual_key_here
```

Example (DO NOT use this, get your own):
```dotenv
VITE_CLERK_PUBLISHABLE_KEY=pk_live_abc123xyz789
```

## Step 4: Configure Clerk Application Settings

In your Clerk Dashboard:

1. Go to **User & Authentication > Settings**
2. Set **Sign in and Sign up URLs** to:
   - Sign in: `http://localhost:8080/auth/login` (dev) or `https://yourdomain.com/auth/login` (prod)
   - Sign up: `http://localhost:8080/auth/register` (dev) or `https://yourdomain.com/auth/register` (prod)

3. Go to **Allowlist** (optional but recommended)
   - Add test emails for development

## Step 5: Test Authentication

1. Run all services:
   ```bash
   npm run dev          # Frontend on 8080
   npm run ai:gateway   # AI on 8787
   npx convex dev       # Convex on 3210
   ```

2. Navigate to `/tech-quiz`
3. Click "Sign In with Clerk"
4. You should see the Clerk sign-in form
5. Create a test account or sign in

## Features Now Enabled

✅ **Sign In/Sign Up** - Clerk handles authentication
✅ **Quiz Auto-Fill** - Name and email pre-populated from Clerk
✅ **Convex Sync** - User data synced to Convex database
✅ **Quiz Update Workflow** - Retaking quiz updates existing record
✅ **Admin Dashboard** - View all quiz results from Convex

## Routes

- `/auth/login` - Clerk Sign In page
- `/auth/register` - Clerk Sign Up page  
- `/tech-quiz` - Quiz (requires login)
- `/admin/results` - View all quiz submissions

## Environment Variables

Make sure your .env.local has:

```dotenv
# Clerk (REQUIRED - get from Clerk Dashboard)
VITE_CLERK_PUBLISHABLE_KEY=pk_your_key_here

# Convex (should already be set)
VITE_CONVEX_URL=http://localhost:3210

# AI Gateway
GROQ_API_KEY=your_groq_key
```

## Troubleshooting

**Issue**: Clerk forms not showing
- **Solution**: Check that `VITE_CLERK_PUBLISHABLE_KEY` is set correctly in .env.local
- Restart frontend: `npm run dev`

**Issue**: User not syncing to Convex
- **Solution**: Check that Convex dev is running: `npx convex dev`
- Check browser console for errors

**Issue**: "Cannot find module" errors
- **Solution**: Run `npm install` to ensure all dependencies are installed

## Next Steps

1. Get your Clerk key from https://clerk.com
2. Update `.env.local` with your Clerk Publishable Key
3. Restart the frontend (`npm run dev`)
4. Test sign in/sign up at `/auth/login`
