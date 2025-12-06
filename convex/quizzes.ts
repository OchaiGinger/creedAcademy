import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

/**
 * Save quiz attempt (user answers)
 */
export const saveQuizAttempt = mutation({
    args: {
        email: v.string(),
        firstName: v.string(),
        answers: v.any(), // { questionId: answerIndex }
        questions: v.array(v.any()), // full questions for record
    },
    handler: async (ctx, args) => {
        const { email, firstName, answers, questions } = args;

        // Get or create user by email
        const existingUser = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", email))
            .first();

        let userId = existingUser?._id;
        if (!userId) {
            userId = await ctx.db.insert("users", {
                // temp ID since we're not using Clerk in MVP
                email,
                fullName: firstName,
                role: "student",
                createdAt: Date.now(),
                updatedAt: Date.now(),
            });
        }

        // Create a temporary quiz if it doesn't exist
        const existingQuiz = await ctx.db
            .query("quizzes")
            .filter((q) => q.eq(q.field("title"), "Tech Career Quiz"))
            .first();

        let quizId: string;
        if (!existingQuiz) {
            quizId = await ctx.db.insert("quizzes", {
                quizType: "interest",
                title: "Tech Career Quiz",
                description: "AI-generated tech career interest quiz",
                questions: questions.map((q: any, idx: number) => ({
                    id: q.id || `q${idx}`,
                    question: q.text,
                    options: (q.choices || []).map((c: string, cidx: number) => ({
                        id: `opt_${cidx}`,
                        text: c,
                    })),
                })),
                createdAt: Date.now(),
                createdByAi: true,
            });
        } else {
            quizId = existingQuiz._id;
        }

        // Save quiz attempt
        const attemptId = await ctx.db.insert("quizAttempts", {
            quizId: quizId as any,
            userId: userId as any,
            answers: JSON.stringify(answers),
            createdAt: Date.now(),
        });

        return { attemptId, userId, quizId };
    },
});

/**
 * Get all courses for recommendation engine
 */
export const getAllCourses = query({
    args: {},
    handler: async (ctx) => {
        const courses = await ctx.db.query("courses").collect();
        return courses;
    },
});

/**
 * Save recommendations after AI analysis
 */
export const saveRecommendations = mutation({
    args: {
        userId: v.any(), // Convex ID
        quizAttemptId: v.any(), // Convex ID
        recommendedCourseIds: v.array(v.string()), // Array of Convex course IDs
        confidence: v.optional(v.number()),
    },
    handler: async (ctx, args) => {
        const { userId, quizAttemptId, recommendedCourseIds, confidence } = args;

        const recId = await ctx.db.insert("recommendations", {
            userId: userId as any,
            quizAttemptId: quizAttemptId as any,
            recommendedCourses: recommendedCourseIds as any,
            confidence: confidence || 0.8,
            createdAt: Date.now(),
        });

        return { recId };
    },
});

/**
 * Get recommendations by user
 */
export const getRecommendationsByUser = query({
    args: {
        email: v.string(),
    },
    handler: async (ctx, args) => {
        const user = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();

        if (!user) return null;

        const recs = await ctx.db
            .query("recommendations")
            .filter((q) => q.eq(q.field("userId"), user._id))
            .order("desc")
            .first();

        if (!recs) return null;

        // Fetch the actual course details
        const courseDetails = await Promise.all(
            recs.recommendedCourses.map((cid: any) => ctx.db.get(cid))
        );

        return {
            recommendation: recs,
            courses: courseDetails.filter((c) => c !== null),
        };
    },
});
