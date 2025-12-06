import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Queries
export const getUserProfile = query({
    args: { email: v.string() },
    async handler(ctx, args) {
        return await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();
    },
});

export const getAllUsers = query({
    async handler(ctx) {
        return await ctx.db.query("users").collect();
    },
});

export const getCourseById = query({
    args: { courseId: v.id("courses") },
    async handler(ctx, args) {
        return await ctx.db.get(args.courseId);
    },
});

// Mutations
export const createOrUpdateUser = mutation({
    args: {
        email: v.string(),
        fullName: v.optional(v.string()),
        imageUrl: v.optional(v.string()),
        recommendations: v.optional(v.array(v.string())), // course names
    },
    async handler(ctx, args) {
        const existing = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();

        const now = Date.now();

        if (existing) {
            await ctx.db.patch(existing._id, {
                fullName: args.fullName,
                imageUrl: args.imageUrl,
                recommendations: args.recommendations || existing.recommendations,
                updatedAt: now,
            });
            return existing._id;
        }

        return await ctx.db.insert("users", {
            email: args.email,
            fullName: args.fullName,
            imageUrl: args.imageUrl,
            recommendations: args.recommendations || [],
            createdAt: now,
            updatedAt: now,
        });
    },
});

export const saveQuizResult = mutation({
    args: {
        email: v.string(),
        fullName: v.string(),
        recommendedCourseNames: v.optional(v.array(v.string())), // course titles (optional)
        analysis: v.optional(v.string()), // JSON stringified analysis result (optional)
    },
    async handler(ctx, args) {
        const now = Date.now();

        // Create or update user with email, fullName, and recommendations
        const existing = await ctx.db
            .query("users")
            .withIndex("by_email", (q) => q.eq("email", args.email))
            .first();

        if (existing) {
            // Update existing user with new data
            await ctx.db.patch(existing._id, {
                fullName: args.fullName,
                recommendations: args.recommendedCourseNames || existing.recommendations,
                updatedAt: now,
            });
            return { userId: existing._id, success: true };
        }

        // Create new user
        const userId = await ctx.db.insert("users", {
            email: args.email,
            fullName: args.fullName,
            recommendations: args.recommendedCourseNames || [],
            createdAt: now,
            updatedAt: now,
        });

        return { userId, success: true };
    },
});

export const issueCertificate = mutation({
    args: {
        userId: v.id("users"),
        courseId: v.id("courses"),
        certificateUrl: v.optional(v.string()),
    },
    async handler(ctx, args) {
        return await ctx.db.insert("certificates", {
            userId: args.userId,
            courseId: args.courseId,
            issuedAt: Date.now(),
            certificateUrl: args.certificateUrl,
        });
    },
});

// Seed courses for creedAcademy (idempotent)
export const seedCourses = mutation({
    async handler(ctx) {
        const existing = await ctx.db.query("courses").collect();
        if (existing.length > 0) return { seeded: false, reason: "courses already seeded" };

        const now = Date.now();

        const courses = [
            {
                title: "Intro to Game Dev (Scratch)",
                description: "Make simple games with Scratch. Great for beginners and younger students.",
                tags: ["games", "scratch", "beginner"],
                estimatedHours: 10,
                price: 0,
                createdAt: now,
                updatedAt: now,
            },
            {
                title: "Websites for Kids (HTML & CSS)",
                description: "Build your first website using HTML and CSS. Kid-friendly projects.",
                tags: ["websites", "html", "css", "beginner"],
                estimatedHours: 15,
                price: 0,
                createdAt: now,
                updatedAt: now,
            },
            {
                title: "Beginner Python: Games and Fun",
                description: "Learn Python through building simple games and projects.",
                tags: ["games", "python", "beginner"],
                estimatedHours: 25,
                price: 0,
                createdAt: now,
                updatedAt: now,
            },
            {
                title: "Robotics Basics",
                description: "An intro to building and programming robots with kid-friendly hardware.",
                tags: ["robots", "hardware", "science"],
                estimatedHours: 30,
                price: 0,
                createdAt: now,
                updatedAt: now,
            },
            {
                title: "Creative Design for Kids",
                description: "Design basics, digital art, and making fun projects.",
                tags: ["design", "art", "creative"],
                estimatedHours: 12,
                price: 0,
                createdAt: now,
                updatedAt: now,
            },
        ];

        const inserted = [];
        for (const c of courses) {
            const id = await ctx.db.insert("courses", c);
            inserted.push(id);
        }

        return { seeded: true, count: inserted.length };
    },
});

// Test mutation to manually create a user for testing
export const testCreateUser = mutation({
    async handler(ctx) {
        const testUser = await ctx.db.insert("users", {
            email: "test@example.com",
            fullName: "Test Student",
            recommendations: ["Intro to Game Dev (Scratch)", "Websites for Kids (HTML & CSS)"],
            createdAt: Date.now(),
            updatedAt: Date.now(),
        });

        return { userId: testUser, success: true, message: "Test user created" };
    },
});
