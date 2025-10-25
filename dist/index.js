// server/index.ts
import express2 from "express";

// server/routes.ts
import { createServer } from "http";

// server/storage.ts
import { randomUUID } from "crypto";
var MemStorage = class {
    tasks;
    notes;
    constructor() {
            this.tasks = /* @__PURE__ */ new Map();
            this.notes = /* @__PURE__ */ new Map();
        }
        // Task methods
    async getTasks() {
        return Array.from(this.tasks.values());
    }
    async getTask(id) {
        return this.tasks.get(id);
    }
    async createTask(insertTask) {
        const id = randomUUID();
        const task = {
            id,
            title: insertTask.title,
            description: insertTask.description || null,
            dueDate: insertTask.dueDate || null,
            completed: insertTask.completed || false,
            priority: insertTask.priority || "medium",
            category: insertTask.category || null
        };
        this.tasks.set(id, task);
        return task;
    }
    async updateTask(id, updates) {
        const task = this.tasks.get(id);
        if (!task) return void 0;
        const updatedTask = {...task, ...updates };
        this.tasks.set(id, updatedTask);
        return updatedTask;
    }
    async deleteTask(id) {
            return this.tasks.delete(id);
        }
        // Note methods
    async getNotes() {
        return Array.from(this.notes.values());
    }
    async getNote(id) {
        return this.notes.get(id);
    }
    async createNote(insertNote) {
        const id = randomUUID();
        const note = {
            id,
            title: insertNote.title,
            content: insertNote.content
        };
        this.notes.set(id, note);
        return note;
    }
    async updateNote(id, updates) {
        const note = this.notes.get(id);
        if (!note) return void 0;
        const updatedNote = {...note, ...updates };
        this.notes.set(id, updatedNote);
        return updatedNote;
    }
    async deleteNote(id) {
        return this.notes.delete(id);
    }
};
var storage = new MemStorage();

// shared/schema.ts
import { sql } from "drizzle-orm";
import { pgTable, text, varchar, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";
var tasks = pgTable("tasks", {
    id: varchar("id").primaryKey().default(sql `gen_random_uuid()`),
    title: text("title").notNull(),
    description: text("description"),
    dueDate: timestamp("due_date"),
    completed: boolean("completed").notNull().default(false),
    priority: text("priority").notNull().default("medium"),
    category: text("category")
});
var insertTaskSchema = createInsertSchema(tasks).omit({
    id: true
}).extend({
    dueDate: z.union([
        z.string().transform((val) => new Date(val)),
        z.date()
    ]).optional().nullable()
});
var updateTaskSchema = insertTaskSchema.partial();
var notes = pgTable("notes", {
    id: varchar("id").primaryKey().default(sql `gen_random_uuid()`),
    title: text("title").notNull(),
    content: text("content").notNull()
});
var insertNoteSchema = createInsertSchema(notes).omit({
    id: true
});
var updateNoteSchema = insertNoteSchema.partial();

// server/routes.ts
async function registerRoutes(app2) {
    app2.get("/api/tasks", async(req, res) => {
        try {
            const tasks2 = await storage.getTasks();
            res.json(tasks2);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch tasks" });
        }
    });
    app2.get("/api/tasks/:id", async(req, res) => {
        try {
            const task = await storage.getTask(req.params.id);
            if (!task) {
                return res.status(404).json({ error: "Task not found" });
            }
            res.json(task);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch task" });
        }
    });
    app2.post("/api/tasks", async(req, res) => {
        try {
            const validated = insertTaskSchema.parse(req.body);
            const task = await storage.createTask(validated);
            res.status(201).json(task);
        } catch (error) {
            res.status(400).json({ error: "Invalid task data" });
        }
    });
    app2.patch("/api/tasks/:id", async(req, res) => {
        try {
            const validated = updateTaskSchema.parse(req.body);
            const task = await storage.updateTask(req.params.id, validated);
            if (!task) {
                return res.status(404).json({ error: "Task not found" });
            }
            res.json(task);
        } catch (error) {
            res.status(400).json({ error: "Invalid task data" });
        }
    });
    app2.delete("/api/tasks/:id", async(req, res) => {
        try {
            const success = await storage.deleteTask(req.params.id);
            if (!success) {
                return res.status(404).json({ error: "Task not found" });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: "Failed to delete task" });
        }
    });
    app2.get("/api/notes", async(req, res) => {
        try {
            const notes2 = await storage.getNotes();
            res.json(notes2);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch notes" });
        }
    });
    app2.get("/api/notes/:id", async(req, res) => {
        try {
            const note = await storage.getNote(req.params.id);
            if (!note) {
                return res.status(404).json({ error: "Note not found" });
            }
            res.json(note);
        } catch (error) {
            res.status(500).json({ error: "Failed to fetch note" });
        }
    });
    app2.post("/api/notes", async(req, res) => {
        try {
            const validated = insertNoteSchema.parse(req.body);
            const note = await storage.createNote(validated);
            res.status(201).json(note);
        } catch (error) {
            res.status(400).json({ error: "Invalid note data" });
        }
    });
    app2.patch("/api/notes/:id", async(req, res) => {
        try {
            const validated = updateNoteSchema.parse(req.body);
            const note = await storage.updateNote(req.params.id, validated);
            if (!note) {
                return res.status(404).json({ error: "Note not found" });
            }
            res.json(note);
        } catch (error) {
            res.status(400).json({ error: "Invalid note data" });
        }
    });
    app2.delete("/api/notes/:id", async(req, res) => {
        try {
            const success = await storage.deleteNote(req.params.id);
            if (!success) {
                return res.status(404).json({ error: "Note not found" });
            }
            res.status(204).send();
        } catch (error) {
            res.status(500).json({ error: "Failed to delete note" });
        }
    });
    const httpServer = createServer(app2);
    return httpServer;
}

// server/vite.ts
import express from "express";
import fs from "fs";
import path2 from "path";
import { createServer as createViteServer, createLogger } from "vite";

// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
var vite_config_default = defineConfig({
    plugins: [
        react(),
        runtimeErrorOverlay(),
        ...process.env.NODE_ENV !== "production" && process.env.REPL_ID !== void 0 ? [
            await
            import ("@replit/vite-plugin-cartographer").then(
                (m) => m.cartographer()
            ),
            await
            import ("@replit/vite-plugin-dev-banner").then(
                (m) => m.devBanner()
            )
        ] : []
    ],
    resolve: {
        alias: {
            "@": path.resolve(
                import.meta.dirname, "client", "src"),
            "@shared": path.resolve(
                import.meta.dirname, "shared"),
            "@assets": path.resolve(
                import.meta.dirname, "attached_assets")
        }
    },
    root: path.resolve(
        import.meta.dirname, "client"),
    build: {
        outDir: path.resolve(
            import.meta.dirname, "dist/public"),
        emptyOutDir: true
    },
    server: {
        fs: {
            strict: true,
            deny: ["**/.*"]
        }
    }
});

// server/vite.ts
import { nanoid } from "nanoid";
var viteLogger = createLogger();

function log(message, source = "express") {
    const formattedTime = ( /* @__PURE__ */ new Date()).toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    });
    console.log(`${formattedTime} [${source}] ${message}`);
}
async function setupVite(app2, server) {
    const serverOptions = {
        middlewareMode: true,
        hmr: { server },
        allowedHosts: true
    };
    const vite = await createViteServer({
        ...vite_config_default,
        configFile: false,
        customLogger: {
            ...viteLogger,
            error: (msg, options) => {
                viteLogger.error(msg, options);
                process.exit(1);
            }
        },
        server: serverOptions,
        appType: "custom"
    });
    app2.use(vite.middlewares);
    app2.use("*", async(req, res, next) => {
        const url = req.originalUrl;
        try {
            const clientTemplate = path2.resolve(
                import.meta.dirname,
                "..",
                "client",
                "index.html"
            );
            let template = await fs.promises.readFile(clientTemplate, "utf-8");
            template = template.replace(
                `src="/src/main.tsx"`,
                `src="/src/main.tsx?v=${nanoid()}"`
            );
            const page = await vite.transformIndexHtml(url, template);
            res.status(200).set({ "Content-Type": "text/html" }).end(page);
        } catch (e) {
            vite.ssrFixStacktrace(e);
            next(e);
        }
    });
}

function serveStatic(app2) {
    const distPath = path2.resolve(
        import.meta.dirname, "public");
    if (!fs.existsSync(distPath)) {
        throw new Error(
            `Could not find the build directory: ${distPath}, make sure to build the client first`
        );
    }
    app2.use(express.static(distPath));
    app2.use("*", (_req, res) => {
        res.sendFile(path2.resolve(distPath, "index.html"));
    });
}

// server/index.ts
var app = express2();
app.use(express2.json({
    verify: (req, _res, buf) => {
        req.rawBody = buf;
    }
}));
app.use(express2.urlencoded({ extended: false }));
app.use((req, res, next) => {
    const start = Date.now();
    const path3 = req.path;
    let capturedJsonResponse = void 0;
    const originalResJson = res.json;
    res.json = function(bodyJson, ...args) {
        capturedJsonResponse = bodyJson;
        return originalResJson.apply(res, [bodyJson, ...args]);
    };
    res.on("finish", () => {
        const duration = Date.now() - start;
        if (path3.startsWith("/api")) {
            let logLine = `${req.method} ${path3} ${res.statusCode} in ${duration}ms`;
            if (capturedJsonResponse) {
                logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
            }
            if (logLine.length > 80) {
                logLine = logLine.slice(0, 79) + "\u2026";
            }
            log(logLine);
        }
    });
    next();
});
(async() => {
    const server = await registerRoutes(app);
    app.use((err, _req, res, _next) => {
        const status = err.status || err.statusCode || 500;
        const message = err.message || "Internal Server Error";
        res.status(status).json({ message });
        throw err;
    });
    if (app.get("env") === "development") {
        await setupVite(app, server);
    } else {
        serveStatic(app);
    }
    const port = parseInt(process.env.PORT || "5000", 10);
    server.listen({
        port,
        host: "127.0.0.1"
    }, () => {
        log(`\u2705 Serving on http://127.0.0.1:${port}`);
    });
})();