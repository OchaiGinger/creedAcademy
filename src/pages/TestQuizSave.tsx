import React, { useState } from "react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const CONVEX_URL = import.meta.env.VITE_CONVEX_URL || "http://localhost:3210";

async function callConvexMutation(functionName: string, args: any) {
    try {
        const resp = await fetch(`${CONVEX_URL}/api/call/${functionName}`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(args),
        });
        if (!resp.ok) {
            const text = await resp.text();
            throw new Error(`${resp.statusText}: ${text}`);
        }
        return await resp.json();
    } catch (e) {
        throw e;
    }
}

export default function TestQuizSave() {
    const [status, setStatus] = useState<string>("");
    const [error, setError] = useState<string>("");
    const [result, setResult] = useState<any>(null);

    const testSaveQuizResult = async () => {
        setStatus("Testing saveQuizResult...");
        setError("");
        setResult(null);
        try {
            const res = await callConvexMutation("users:saveQuizResult", {
                email: "john@example.com",
                fullName: "John Doe",
                recommendedCourseNames: [
                    "Intro to Game Dev (Scratch)",
                    "Websites for Kids (HTML & CSS)",
                ],
                analysis: JSON.stringify({
                    strengths: [{ topic: "creativity", score: 0.9 }],
                    weaknesses: [],
                    interestTags: ["games", "design"],
                    kidFriendlySummary: "You have strong creative interests!",
                }),
            });
            setStatus("✅ saveQuizResult succeeded!");
            setResult(res);
            console.log("Result:", res);
        } catch (e: any) {
            setError(`❌ ${e?.message || String(e)}`);
            console.error(e);
        }
    };

    const testCreateUser = async () => {
        setStatus("Testing testCreateUser...");
        setError("");
        setResult(null);
        try {
            const res = await callConvexMutation("users:testCreateUser", {});
            setStatus("✅ testCreateUser succeeded!");
            setResult(res);
            console.log("Result:", res);
        } catch (e: any) {
            setError(`❌ ${e?.message || String(e)}`);
            console.error(e);
        }
    };

    return (
        <Layout>
            <div className="container mx-auto py-12 max-w-2xl">
                <h1 className="text-3xl font-bold mb-6">Test Quiz Save</h1>
                <p className="text-gray-600 mb-8">
                    Use this page to manually test the Convex mutations for saving quiz results.
                </p>

                <div className="space-y-4 mb-8">
                    <Card>
                        <CardContent className="p-6 space-y-4">
                            <h2 className="text-xl font-semibold">Test saveQuizResult</h2>
                            <p className="text-sm text-gray-600">
                                Manually call the saveQuizResult mutation to save a test user with recommendations.
                            </p>
                            <Button onClick={testSaveQuizResult} className="w-full">
                                Test saveQuizResult
                            </Button>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardContent className="p-6 space-y-4">
                            <h2 className="text-xl font-semibold">Test Manual User Creation</h2>
                            <p className="text-sm text-gray-600">
                                Directly create a test user in the database.
                            </p>
                            <Button onClick={testCreateUser} className="w-full" variant="outline">
                                Test Manual Creation
                            </Button>
                        </CardContent>
                    </Card>
                </div>

                {status && (
                    <Card className="bg-blue-50 border-blue-200">
                        <CardContent className="p-4">
                            <p className="text-blue-900">{status}</p>
                        </CardContent>
                    </Card>
                )}

                {error && (
                    <Card className="bg-red-50 border-red-200 mt-4">
                        <CardContent className="p-4">
                            <p className="text-red-900 font-mono text-sm whitespace-pre-wrap">{error}</p>
                        </CardContent>
                    </Card>
                )}

                {result && (
                    <Card className="bg-green-50 border-green-200 mt-4">
                        <CardContent className="p-4">
                            <p className="text-green-900 font-semibold mb-2">Result:</p>
                            <pre className="text-sm bg-white p-3 rounded border border-green-200 overflow-auto max-h-64">
                                {JSON.stringify(result, null, 2)}
                            </pre>
                        </CardContent>
                    </Card>
                )}

                <div className="mt-8 p-4 bg-yellow-50 border border-yellow-200 rounded">
                    <p className="text-sm text-yellow-900">
                        <strong>Steps to verify:</strong>
                    </p>
                    <ol className="text-sm text-yellow-900 list-decimal ml-5 mt-2 space-y-1">
                        <li>Make sure Convex dev is running: <code>npx convex dev</code></li>
                        <li>Click a test button above</li>
                        <li>Check the result below</li>
                        <li>
                            Verify in Convex dashboard (run <code>npx convex dashboard</code>)
                        </li>
                        <li>Check the Users table to see the new record</li>
                    </ol>
                </div>
            </div>
        </Layout>
    );
}
