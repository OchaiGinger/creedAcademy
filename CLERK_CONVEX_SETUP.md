# Clerk & Convex Setup Guide

This document walks you through setting up Clerk authentication and Convex backend for your Code Fusion Academy+ project.

## Prerequisites

- Node.js 16+ and npm installed
- A Clerk account (https://dashboard.clerk.com)
- A Convex account (https://dashboard.convex.dev)

## Installation

All packages have been installed via npm:
- `@clerk/clerk-react` - Clerk React SDK
- `@clerk/types` - Clerk TypeScript types
- `convex` - Convex client and SDK

## Step 1: Set up Clerk

### 1.1 Create a Clerk Application

1. Go to https://dashboard.clerk.com
2. Sign in or create an account
3. Click "Create Application"
4. Choose your preferred sign-in method (email, social auth, etc.)
5. Copy your **Publishable Key** from the API Keys section

### 1.2 Add Environment Variables

Update your `.env.local` file with your Clerk Publishable Key:

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxxxx
VITE_CLERK_SIGN_IN_URL=/sign-in
VITE_CLERK_SIGN_UP_URL=/sign-up
```

## Step 2: Set up Convex

### 2.1 Create a Convex Project

1. Go to https://dashboard.convex.dev
2. Sign in or create an account
3. Click "Create a Project"
4. Choose a name and region
5. Copy your **Deployment URL**

### 2.2 Add Convex Environment Variable

Update your `.env.local` file with your Convex URL:

```env
VITE_CONVEX_URL=https://your-project-id.convex.cloud
```

### 2.3 Initialize Convex Locally

From the project root, run:

```bash
npx convex dev
```

This will:
- Start the local Convex development server
- Create necessary configuration files
- Sync your schema to the backend

## Step 3: Deploy Your Schema

With `npx convex dev` running in a terminal, your schema changes will automatically deploy. The schema file is located at:

```
convex/schema.ts
```

## Step 4: Using Clerk & Convex in Your App

### Authentication Status Component

The project includes a ready-to-use authentication status component:

```tsx
import { ClerkAuthStatus } from "@/components/auth/ClerkAuthStatus";

export function Navbar() {
  return (
    <nav>
      {/* Your nav content */}
      <ClerkAuthStatus />
    </nav>
  );
}
```

### Using Custom Hooks

The project includes helpful hooks for working with Clerk and Convex:

```tsx
import { useClerkUser } from "@/hooks/useClerkConvex";

export function Profile() {
  const { user, email, isSignedIn } = useClerkUser();

  if (!isSignedIn) return <p>Please sign in</p>;

  return <div>Welcome, {user?.fullName}!</div>;
}
```

### Querying Data from Convex

```tsx
import { useQuery } from "convex/react";
import { api } from "@/convex/_generated/api";
import { useUser } from "@clerk/clerk-react";

export function UserCourses() {
  const { user } = useUser();
  const courses = useQuery(api.users.getUserCourses, 
    user ? { userId: user.id } : "skip"
  );

  if (courses === undefined) return <div>Loading...</div>;

  return (
    <div>
      {courses.map((course) => (
        <div key={course._id}>{course.title}</div>
      ))}
    </div>
  );
}
```

### Mutating Data in Convex

```tsx
import { useMutation } from "convex/react";
import { api } from "@/convex/_generated/api";

export function EnrollButton({ courseId }) {
  const enrollCourse = useMutation(api.users.enrollCourse);

  const handleEnroll = async () => {
    try {
      await enrollCourse({
        userId: "user_id_here",
        courseId: courseId,
      });
      alert("Enrolled successfully!");
    } catch (error) {
      console.error("Enrollment failed:", error);
    }
  };

  return <button onClick={handleEnroll}>Enroll Now</button>;
}
```

## File Structure

```
src/
├── hooks/
│   └── useClerkConvex.ts          # Hooks for Clerk + Convex integration
├── components/auth/
│   └── ClerkAuthStatus.tsx        # Auth status component
│
convex/
├── schema.ts                       # Database schema definitions
├── users.ts                        # User-related queries & mutations
├── _generated/                     # Auto-generated types (do not edit)
└── README.md                       # Convex configuration guide

.env.local                          # Environment variables (add your keys here)
```

## Environment Variables

Your `.env.local` file should include:

```env
# Clerk (get from https://dashboard.clerk.com/api-keys)
VITE_CLERK_PUBLISHABLE_KEY=pk_live_xxxxx
VITE_CLERK_SIGN_IN_URL=/sign-in
VITE_CLERK_SIGN_UP_URL=/sign-up

# Convex (get from https://dashboard.convex.dev)
VITE_CONVEX_URL=https://your-project-id.convex.cloud
```

## Commands

### Development

```bash
# Start Vite dev server
npm run dev

# In another terminal, start Convex dev server
npx convex dev
```

### Production Deployment

```bash
# Deploy to Convex production
npx convex deploy

# Build your Vite app for production
npm run build
```

## Schema Overview

The included schema provides:

- **users** - Stores user data synced from Clerk
- **courses** - Course information with instructor
- **enrollments** - Track student enrollments and progress
- **certificates** - Issued certificates for completed courses

You can modify and extend this schema in `convex/schema.ts`.

## Common Tasks

### Syncing Clerk User to Convex

When a user signs up with Clerk, you'll want to create their profile in Convex:

```tsx
import { useMutation } from "convex/react";
import { useUser } from "@clerk/clerk-react";
import { api } from "@/convex/_generated/api";
import { useEffect } from "react";

export function UserSync() {
  const { user } = useUser();
  const createUser = useMutation(api.users.createOrUpdateUser);

  useEffect(() => {
    if (user) {
      createUser({
        clerkId: user.id,
        email: user.emailAddresses[0]?.emailAddress || "",
        fullName: user.fullName,
        imageUrl: user.imageUrl,
      });
    }
  }, [user, createUser]);

  return null;
}
```

### Creating a Protected Route

```tsx
import { useAuth } from "@clerk/clerk-react";
import { Navigate } from "react-router-dom";

export function ProtectedComponent() {
  const { isSignedIn, isLoaded } = useAuth();

  if (!isLoaded) return <div>Loading...</div>;
  if (!isSignedIn) return <Navigate to="/sign-in" />;

  return <div>Protected content</div>;
}
```

## Troubleshooting

### Convex not syncing
- Make sure `npx convex dev` is running
- Check that `VITE_CONVEX_URL` is set in `.env.local`
- Restart the dev server

### Clerk authentication not working
- Verify `VITE_CLERK_PUBLISHABLE_KEY` is correct
- Check Clerk dashboard for sign-up/sign-in URLs configuration
- Clear browser cache and cookies

### Type errors with Convex
- Run `npx convex dev` to regenerate types
- Check `convex/_generated/api.ts` exists

## Resources

- [Clerk Documentation](https://clerk.com/docs)
- [Convex Documentation](https://docs.convex.dev)
- [Clerk + React Guide](https://clerk.com/docs/quickstarts/react)
- [Convex React Guide](https://docs.convex.dev/client/react)

## Next Steps

1. Add your Clerk keys to `.env.local`
2. Add your Convex URL to `.env.local`
3. Run `npm run dev` and `npx convex dev`
4. Extend the schema in `convex/schema.ts` for your needs
5. Create mutations and queries in Convex files
6. Build your components using the provided hooks and examples

Good luck! 🚀
