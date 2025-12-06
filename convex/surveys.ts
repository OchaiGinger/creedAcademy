import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

//
// 1. GET SURVEY QUESTIONS (Kid-Friendly)
//
export const getSurveyQuestions = query({
    handler: async (ctx) => {
        return [
            {
                id: "q_age",
                text: "How old are you? (just type a number)",
                type: "number",
            },
            {
                id: "q_interest",
                text: "What do you like most: games, robots, apps, websites, or art?",
                type: "choice",
                choices: ["games", "robots", "apps", "websites", "art"],
            },
            {
                id: "q_time",
                text: "How much time can you spend each week? (hours)",
                type: "number",
            },
            {
                id: "q_subject",
                text: "Which school subject do you enjoy? Math, Science, English, or Art?",
                type: "choice",
                choices: ["math", "science", "english", "art"],
            },
            {
                id: "q_goal",
                text: "Do you want to make games, build robots, make websites, or make cool designs?",
                type: "choice",
                choices: ["make games", "build robots", "make websites", "design"],
            },
            {
                id: "q_learning",
                text: "Do you like step-by-step lessons or exploring by trying things?",
                type: "choice",
                choices: ["step-by-step", "explore by trying"],
            },
        ];
    },
});

//
// 2. SAVE STUDENT SURVEY RESPONSE
//
export const saveSurveyResponse = mutation({
    handler: async (ctx, args) => {
        // args: { clerkId?: string, responses?: Record<string, any> }
        const clerkId = args?.clerkId || undefined;
        const responsesObj = args?.responses || {};
        const responsesJson = typeof responsesObj === "string" ? responsesObj : JSON.stringify(responsesObj);
        return await ctx.db.insert("surveyResponses", {
            // clerkId, 
            responsesJson,
            createdAt: Date.now(),
        });
    },
});

//
// 3. SEED DEFAULT QUESTIONS (Optional)
//
export const seedSurveyQuestions = mutation({
    handler: async (ctx) => {
        const existing = await ctx.db.query("surveyQuestions").collect();
        if (existing.length > 0) {
            return { seeded: false, reason: "already seeded" };
        }

        const questionsToInsert = [
            {
                questionId: "q_age",
                text: "How old are you? (just type a number)",
                type: "number",
                createdAt: Date.now(),
            },
            {
                questionId: "q_interest",
                text: "What do you like most: games, robots, apps, websites, or art?",
                type: "choice",
                choices: ["games", "robots", "apps", "websites", "art"],
                createdAt: Date.now(),
            },
            {
                questionId: "q_time",
                text: "How much time can you spend each week? (hours)",
                type: "number",
                createdAt: Date.now(),
            },
            {
                questionId: "q_subject",
                text: "Which school subject do you enjoy? Math, Science, English, or Art?",
                type: "choice",
                choices: ["math", "science", "english", "art"],
                createdAt: Date.now(),
            },
            {
                questionId: "q_goal",
                text: "Do you want to make games, build robots, make websites, or make cool designs?",
                type: "choice",
                choices: ["make games", "build robots", "make websites", "design"],
                createdAt: Date.now(),
            },
            {
                questionId: "q_learning",
                text: "Do you like step-by-step lessons or exploring by trying things?",
                type: "choice",
                choices: ["step-by-step", "explore by trying"],
                createdAt: Date.now(),
            },
        ];

        for (const q of questionsToInsert) {
            await ctx.db.insert("surveyQuestions", q);
        }

        return { seeded: true };
    },
});

//
// 4. COURSE RECOMMENDATION ENGINE
//
export const recommendCourses = query({
    handler: async (ctx, args) => {
        const courses = await ctx.db.query("courses").collect();
        const scores = courses.map((course) => {
            let score = 0;
            // course may not have tags/estimatedHours (optional in schema)
            const tags: string[] = (course as any).tags || [];

            // responses may be passed as object or JSON string
            const rawResponses = args?.responses ?? args?.responsesJson ?? {};
            let responsesObj: Record<string, any> = {};
            if (typeof rawResponses === "string") {
                try { responsesObj = JSON.parse(rawResponses); } catch { responsesObj = {}; }
            } else {
                responsesObj = rawResponses as Record<string, any>;
            }

            const interest = (responsesObj["q_interest"] || "").toString().toLowerCase();
            const goal = (responsesObj["q_goal"] || "").toString().toLowerCase();
            const subject = (responsesObj["q_subject"] || "").toString().toLowerCase();

            // Simple keyword scoring
            tags.forEach((t: string) => {
                const tt = t.toLowerCase();
                if (interest && tt.includes(interest)) score += 3;
                if (goal && tt.includes(goal.split(" ")[1] || goal)) score += 3;
                if (subject && tt.includes(subject)) score += 2;
            });

            // Time preference
            const time = Number(responsesObj["q_time"] || 0);
            if (!isNaN(time)) {
                const estimated = (course as any).estimatedHours || 0;
                if (time < 3 && estimated <= 20) score += 2;
                if (time >= 3 && estimated > 20) score += 2;
            }

            return { course, score };
        });

        // Sort highest score → lowest
        scores.sort((a, b) => b.score - a.score);

        // Return top 3
        return scores.slice(0, 3).map((s) => ({
            course: s.course,
            score: s.score,
        }));
    },
});
