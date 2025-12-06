import { useQuery } from 'convex/react';
import { useUser, useAuth as useClerkAuth } from '@clerk/clerk-react';
import { api } from "../../convex/_generated/api";

/**
 * Hook to get the current user from Clerk along with their Convex data
 */
export const useClerkUser = () => {
    const { user, isLoaded } = useUser();
    const { isSignedIn, sessionId } = useClerkAuth();

    return {
        user,
        isLoaded,
        isSignedIn,
        sessionId,
        userId: user?.id,
        email: user?.emailAddresses[0]?.emailAddress,
    };
};

/**
 * Hook to fetch user profile data from Convex
 * This assumes you have a 'users' table in Convex
 */
export const useConvexUserProfile = () => {
    const { user } = useUser();

    // Query user profile from Convex - adjust based on your schema
    const userProfile = useQuery(
        api.users?.getProfile || null,
        user?.id ? { clerkId: user.id } : 'skip'
    );

    return userProfile;
};

/**
 * Hook to sync Clerk user with Convex on first sign up
 * Call this in your sign-up page
 */
export const useSyncUserToConvex = () => {
    const { user } = useUser();
    const { isLoaded } = useClerkAuth();

    const syncUser = async () => {
        if (!user || !isLoaded) return;

        try {
            // This will depend on your Convex mutation setup
            // Example mutation call:
            // await mutation(api.users.createOrUpdateUser, {
            //   clerkId: user.id,
            //   email: user.emailAddresses[0]?.emailAddress,
            //   fullName: user.fullName,
            //   imageUrl: user.imageUrl,
            // });
            console.log('User synced to Convex:', user.id);
        } catch (error) {
            console.error('Failed to sync user:', error);
        }
    };

    return { syncUser };
};
