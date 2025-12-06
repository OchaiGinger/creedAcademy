#!/usr/bin/env node
/**
 * Simple API Server for Quiz Results
 * Saves quiz data to a JSON file (or can be extended to use a database)
 * Run: node backend-api.js
 */

import express from "express";
import bodyParser from "body-parser";
import * as fs from "fs";
import * as path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Enable CORS for all routes
app.use((req, res, next) => {
    res.header("Access-Control-Allow-Origin", "*");
    res.header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
    res.header("Access-Control-Allow-Headers", "Content-Type, Authorization");
    if (req.method === "OPTIONS") {
        return res.sendStatus(200);
    }
    next();
});

app.use(bodyParser.json());

// Path to store quiz results
const dataDir = path.join(__dirname, "quiz-data");
const usersFile = path.join(dataDir, "users.json");

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
}

// Load users from file
function loadUsers() {
    if (!fs.existsSync(usersFile)) {
        fs.writeFileSync(usersFile, JSON.stringify([], null, 2));
        return [];
    }
    try {
        const data = fs.readFileSync(usersFile, "utf-8");
        return JSON.parse(data);
    } catch (e) {
        console.warn("Failed to parse users file, returning empty array");
        return [];
    }
}

// Save users to file
function saveUsers(users) {
    fs.writeFileSync(usersFile, JSON.stringify(users, null, 2));
}

// Health check endpoint
app.get("/health", (req, res) => {
    res.json({ status: "ok", message: "API server is running" });
});

// Save quiz result endpoint
app.post("/api/quiz/save", async (req, res) => {
    try {
        const { email, fullName, recommendedCourseNames = [], analysis } = req.body;

        if (!email || !fullName) {
            return res.status(400).json({
                error: "Missing required fields: email and fullName",
            });
        }

        console.log(`📝 Saving quiz result for ${email}...`);

        const users = loadUsers();

        // Find existing user or create new one
        const existingUserIndex = users.findIndex(u => u.email === email);

        const userData = {
            id: existingUserIndex >= 0 ? users[existingUserIndex].id : `user_${Date.now()}`,
            email,
            fullName,
            recommendedCourseNames,
            analysis: typeof analysis === "string" ? JSON.parse(analysis) : analysis,
            createdAt: existingUserIndex >= 0 ? users[existingUserIndex].createdAt : new Date().toISOString(),
            updatedAt: new Date().toISOString(),
        };

        if (existingUserIndex >= 0) {
            users[existingUserIndex] = userData;
        } else {
            users.push(userData);
        }

        saveUsers(users);

        console.log(`✅ Quiz result saved successfully for ${email}`);
        res.json({
            success: true,
            message: "Quiz result saved successfully",
            user: userData,
        });
    } catch (error) {
        console.error("❌ Error saving quiz result:", error);
        res.status(500).json({
            error: "Failed to save quiz result",
            detail: error instanceof Error ? error.message : String(error),
        });
    }
});

// Get user results endpoint
app.get("/api/quiz/user/:email", async (req, res) => {
    try {
        const { email } = req.params;
        const users = loadUsers();
        const user = users.find(u => u.email === email);

        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(user);
    } catch (error) {
        console.error("❌ Error fetching user:", error);
        res.status(500).json({
            error: "Failed to fetch user",
            detail: error instanceof Error ? error.message : String(error),
        });
    }
});

// Get all users endpoint
app.get("/api/quiz/users", async (req, res) => {
    try {
        const users = loadUsers();
        res.json(users);
    } catch (error) {
        console.error("❌ Error fetching users:", error);
        res.status(500).json({
            error: "Failed to fetch users",
            detail: error instanceof Error ? error.message : String(error),
        });
    }
});

const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`🚀 API server running on http://localhost:${port}`);
    console.log(`📁 Quiz data stored in: ${dataDir}`);
    console.log(`📄 Users file: ${usersFile}`);
});
