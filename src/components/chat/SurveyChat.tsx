import React, { useEffect, useState } from "react";
import { useUser } from "@clerk/clerk-react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../../../convex/_generated/api";

const AI_GATEWAY_URL = (import.meta.env.VITE_AI_GATEWAY_URL) || "http://localhost:8787";

// Simple kid-friendly chat survey component
export default function SurveyChat() {
    const [questions, setQuestions] = useState<any[]>([]);
    const saveResponse = useMutation(api.surveys.saveSurveyResponse);
    // We'll trigger the query on-demand by switching `recommendArgs` from 'skip' to the payload
    const [recommendArgs, setRecommendArgs] = useState<any>('skip');
    const { data: recommendData } = useQuery(api.surveys.recommendCourses, recommendArgs as any);
    const { user } = useUser();

    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, any>>({});
    const [finished, setFinished] = useState(false);
    const [recommendations, setRecommendations] = useState<any[]>([]);

    useEffect(() => {
        // Try to fetch questions from local AI gateway first (OpenAI + DeepSeek). If it fails, fall back to Convex seeded questions.
        let mounted = true;

        async function fetchFromGateway() {
            try {
                const resp = await fetch(`${AI_GATEWAY_URL}/generate-questions`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ subject: "general", desiredCount: 6 }),
                });
                if (!mounted) return;
                if (!resp.ok) throw new Error("gateway error");
                const json = await resp.json();
                if (json.questions && Array.isArray(json.questions)) {
                    setQuestions(json.questions);
                    setIndex(0);
                    return;
                }
            } catch (e) {
                // ignore and fallback
                console.debug("AI gateway not available, falling back to Convex questions:", e);
            }
            // Fallback: use built-in static kid-friendly questions so page doesn't crash
            if (mounted) {
                setQuestions([
                    { id: "q1", text: "How old are you? (just type a number)", type: "number" },
                    { id: "q2", text: "What do you like most: games, robots, apps, websites, or art?", type: "choice", choices: ["games", "robots", "apps", "websites", "art"] },
                    { id: "q3", text: "How much time can you spend each week? (hours)", type: "number" },
                    { id: "q4", text: "Which school subject do you enjoy? Math, Science, English, or Art?", type: "choice", choices: ["math", "science", "english", "art"] },
                    { id: "q5", text: "Do you want to make games, build robots, make websites, or make cool designs?", type: "choice", choices: ["make games", "build robots", "make websites", "design"] },
                    { id: "q6", text: "Do you like step-by-step lessons or exploring by trying things?", type: "choice", choices: ["step-by-step", "explore by trying"] },
                ]);
                setIndex(0);
            }
        }

        fetchFromGateway();

        return () => { mounted = false };
    }, []);

    if (!questions || questions.length === 0) return <div>Loading survey...</div>;

    const current = questions[index];

    const submitAnswer = async (value: any) => {
        setAnswers((a) => ({ ...a, [current.id]: value }));
        if (index + 1 < questions.length) {
            setIndex(index + 1);
        } else {
            // finished
            setFinished(true);
            try {
                await saveResponse({ clerkId: user?.id || null, responses: { ...answers, [current.id]: value } });
            } catch (e) {
                console.error("Failed to save response", e);
            }

            try {
                // Trigger the recommend query by setting the args; results populate via `recommendData`
                setRecommendArgs({ responses: { ...answers, [current.id]: value } });
            } catch (e) {
                console.error("Recommend trigger failed", e);
            }
        }
    };

    // When recommendData updates, copy into local recommendations state
    useEffect(() => {
        if (recommendData && Array.isArray(recommendData)) {
            setRecommendations(recommendData as any[]);
        }
    }, [recommendData]);

    if (finished) {
        return (
            <div className="p-4">
                <h3 className="text-lg font-semibold">Thanks! Here are some courses for you</h3>
                {recommendations.length === 0 && <p>No recommendations found.</p>}
                <ul className="mt-3 space-y-2">
                    {recommendations.map((r: any, idx: number) => (
                        <li key={idx} className="p-3 border rounded">
                            <div className="font-bold">{r.course.title}</div>
                            <div className="text-sm">{r.course.description}</div>
                            <div className="text-xs mt-1">Match score: {r.score}</div>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    return (
        <div className="p-4">
            <div className="mb-3">
                <div className="text-sm text-muted">Question {index + 1} of {questions.length}</div>
                <div className="text-lg font-semibold mt-2">{current.text}</div>
            </div>

            {/* Input UI */}
            {current.type === "number" && (
                <NumberInput onSubmit={(v: number) => submitAnswer(v)} />
            )}

            {current.type === "choice" && (
                <ChoiceInput choices={current.choices || []} onSubmit={(v: any) => submitAnswer(v)} />
            )}

            <div className="mt-4 text-sm text-muted">Answer like you would tell a friend.</div>
        </div>
    );
}

function NumberInput({ onSubmit }: { onSubmit: (v: number) => void }) {
    const [val, setVal] = useState("");
    return (
        <div className="flex gap-2">
            <input value={val} onChange={(e) => setVal(e.target.value)} className="input" placeholder="Type a number" />
            <button className="btn" onClick={() => onSubmit(Number(val) || 0)}>OK</button>
        </div>
    );
}

function ChoiceInput({ choices, onSubmit }: { choices: string[]; onSubmit: (v: any) => void }) {
    return (
        <div className="grid grid-cols-1 gap-2">
            {choices.map((c) => (
                <button key={c} className="btn" onClick={() => onSubmit(c)}>{c}</button>
            ))}
        </div>
    );
}
