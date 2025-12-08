import { SignIn } from "@clerk/clerk-react";
import Layout from "@/components/layout/Layout";

export default function LoginPage() {
    return (
        <Layout>
            <div className="min-h-screen bg-gradient-to-br from-academy-light via-background to-primary/5 py-12 px-4">
                <div className="container mx-auto max-w-md">
                    <div className="text-center mb-8">
                        <h1 className="text-3xl font-heading font-bold text-foreground mb-2">
                            Sign In
                        </h1>
                        <p className="text-muted-foreground">
                            Sign in to your account to access quizzes and track your progress
                        </p>
                    </div>

                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <SignIn
                            path="/auth/login"
                            routing="path"
                            signUpUrl="/auth/register"
                        />
                    </div>
                </div>
            </div>
        </Layout>
    );
}
