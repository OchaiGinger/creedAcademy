import { useQuery } from "convex/react";
import Layout from "@/components/layout/Layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Download } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { api } from "../../convex/_generated/api";

interface User {
    _id: string;
    email: string;
    fullName?: string;
    recommendations?: string[];
    createdAt: number;
    updatedAt: number;
}

export default function AdminDashboard() {
    const navigate = useNavigate();
    const users = useQuery(api.users.getAllUsers) || [];

    const handleDownload = () => {
        const dataStr = JSON.stringify(users, null, 2);
        const dataBlob = new Blob([dataStr], { type: "application/json" });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement("a");
        link.href = url;
        link.download = `quiz-results-${new Date().toISOString().split("T")[0]}.json`;
        link.click();
    };

    const formatDate = (timestamp: number) => {
        return new Date(timestamp).toLocaleDateString() + " at " + new Date(timestamp).toLocaleTimeString();
    };

    return (
        <Layout>
            <div className="min-h-screen bg-gradient-to-br from-academy-light via-background to-primary/5 py-12 px-4">
                <div className="container mx-auto max-w-6xl">
                    {/* Header */}
                    <div className="flex items-center justify-between mb-8">
                        <div className="flex items-center gap-4">
                            <Button
                                variant="outline"
                                size="icon"
                                onClick={() => navigate("/")}
                            >
                                <ArrowLeft className="w-4 h-4" />
                            </Button>
                            <div>
                                <h1 className="text-4xl font-heading font-bold text-foreground">
                                    Quiz Results Dashboard
                                </h1>
                                <p className="text-muted-foreground mt-1">
                                    View all submitted quiz responses from Convex
                                </p>
                            </div>
                        </div>
                        <Button
                            onClick={handleDownload}
                            disabled={users.length === 0}
                            className="gap-2"
                        >
                            <Download className="w-4 h-4" />
                            Export JSON
                        </Button>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                        <Card>
                            <CardContent className="p-6">
                                <div className="text-3xl font-bold text-primary">{users.length}</div>
                                <div className="text-sm text-muted-foreground">Total Users</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="p-6">
                                <div className="text-3xl font-bold text-secondary">
                                    {users.length > 0 ? formatDate(users[0].createdAt).split(" at ")[0] : "N/A"}
                                </div>
                                <div className="text-sm text-muted-foreground">First Submission</div>
                            </CardContent>
                        </Card>
                        <Card>
                            <CardContent className="p-6">
                                <div className="text-3xl font-bold text-academy-tertiary">
                                    {users.filter(u => u.recommendations?.length).length}
                                </div>
                                <div className="text-sm text-muted-foreground">With Recommendations</div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Empty State */}
                    {users.length === 0 && (
                        <Card>
                            <CardContent className="p-8 text-center">
                                <div className="text-muted-foreground mb-4">No quiz submissions yet</div>
                                <Button onClick={() => navigate("/tech-quiz")}>
                                    Take the Quiz
                                </Button>
                            </CardContent>
                        </Card>
                    )}

                    {/* Results Table */}
                    {users.length > 0 && (
                        <div className="space-y-4">
                            {users.map((user) => (
                                <Card key={user._id} className="hover:shadow-md transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            {/* Left Column */}
                                            <div className="space-y-3">
                                                <div>
                                                    <div className="text-sm text-muted-foreground">Name</div>
                                                    <div className="font-semibold text-lg">
                                                        {user.fullName || "N/A"}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-muted-foreground">Email</div>
                                                    <div className="font-mono text-sm break-all">{user.email}</div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-muted-foreground">Submitted</div>
                                                    <div className="text-sm">
                                                        {formatDate(user.createdAt)}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Right Column */}
                                            <div className="space-y-3">
                                                <div>
                                                    <div className="text-sm text-muted-foreground">Recommended Courses</div>
                                                    {user.recommendations && user.recommendations.length > 0 ? (
                                                        <ul className="mt-2 space-y-1">
                                                            {user.recommendations.map((course, idx) => (
                                                                <li key={idx} className="text-sm flex items-center gap-2">
                                                                    <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                                                                    {course}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    ) : (
                                                        <div className="text-sm text-muted-foreground italic">No recommendations</div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </Layout>
    );
}