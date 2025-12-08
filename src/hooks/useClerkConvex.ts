import { useQuery, useMutation } from 'convex/react';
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
    const userEmail = user?.emailAddresses[0]?.emailAddress || "";

    // Query user profile from Convex by email
    const userProfile = useQuery(
        api.users.getUserProfile,
        userEmail ? { email: userEmail } : "skip"
    );

    return userProfile;
};

/**
 * Hook to sync Clerk user with Convex on first sign up
 * Call this in your sign-up page
 */
export const useSyncUserToConvex = () => {
    const { user, isLoaded } = useClerkAuth();
    const saveQuizResult = useMutation(api.users.saveQuizResult);

    const syncUser = async () => {
        if (!user || !isLoaded) return;

        try {
            const userEmail = (user as any)?.emailAddresses?.[0]?.emailAddress;
            const fullName = (user as any)?.fullName || "";

            if (!userEmail) {
                console.warn('No email found for user');
                return;
            }

            // Sync user to Convex using saveQuizResult mutation
            const result = await saveQuizResult({
                email: userEmail,
                fullName: fullName,
                recommendedCourseNames: [],
            });

            console.log('✅ User synced to Convex:', result);
            return result;
        } catch (error) {
            console.error('❌ Failed to sync user:', error);
        }
    };

    return { syncUser };
};
