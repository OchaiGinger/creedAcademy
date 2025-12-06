import { useAuth, UserButton, SignInButton, SignUpButton } from "@clerk/clerk-react";
import { useClerkUser } from "@/hooks/useClerkConvex";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export const ClerkAuthStatus = () => {
    const { isSignedIn, isLoaded } = useAuth();
    const { user, email } = useClerkUser();

    if (!isLoaded) {
        return (
            <div className="flex items-center gap-2">
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Loading...</span>
            </div>
        );
    }

    if (isSignedIn) {
        return (
            <div className="flex items-center gap-4">
                <div className="text-sm">
                    <p className="font-medium">{user?.fullName || "User"}</p>
                    <p className="text-gray-500">{email}</p>
                </div>
                <UserButton />
            </div>
        );
    }

    return (
        <div className="flex gap-2">
            <SignInButton mode="modal">
                <Button variant="outline">Sign In</Button>
            </SignInButton>
            <SignUpButton mode="modal">
                <Button>Sign Up</Button>
            </SignUpButton>
        </div>
    );
};
