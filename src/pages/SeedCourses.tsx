import React, { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

export default function SeedCourses() {
    const [status, setStatus] = useState<string | null>(null);

    // Safe: only call if the generated api exists
    let seedMutation: any = null;
    try {
        seedMutation = api.users?.seedCourses ? useMutation(api.users.seedCourses) : null;
    } catch (e) {
        seedMutation = null;
    }

    const onSeed = async () => {
        setStatus("Seeding...");
        try {
            if (!seedMutation) {
                setStatus("Convex API not available. Run `npx convex dev` to generate the client.");
                return;
            }
            await seedMutation({});
            setStatus("Seed complete.");
        } catch (e: any) {
            console.error(e);
            setStatus("Seed failed: " + (e?.message || String(e)));
        }
    };

    return (
        <Layout>
            <div className="container mx-auto py-12">
                <h1 className="text-2xl font-bold mb-4">Seed Courses</h1>
                <p className="mb-4">This page helps seed example courses into Convex for development.</p>
                <div className="mb-4">
                    <Button onClick={onSeed}>Seed Courses</Button>
                </div>
                {status && <div className="mt-3 text-sm">{status}</div>}
                <div className="mt-6 text-xs text-gray-500">Note: Ensure you have started Convex dev (`npx convex dev`) so the generated client exists.</div>
            </div>
        </Layout>
    );
}
