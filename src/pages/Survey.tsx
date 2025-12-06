import React from "react";
import SurveyChat from "@/components/chat/SurveyChat";

export default function SurveyPage() {
    return (
        <div className="max-w-2xl mx-auto p-6">
            <h1 className="text-2xl font-bold mb-4">Find the Best Course for You</h1>
            <p className="mb-4">Answer a few quick questions — it's written so anyone under 15 can understand.</p>
            <SurveyChat />
        </div>
    );
}
