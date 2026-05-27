import express from "express";
import type { Application, Request, Response } from "express";
import { initNeo4JDriver } from "./drivers/neo4j";
import { executeTestQueryGraph } from "./query";

const app: Application = express();
const port = 3000; // The port your express server will be running on.

// Enable URL-encoded form data parsing
app.use(express.urlencoded({ extended: true }));

// Middleware to parse JSON bodies
app.use(express.json());
initNeo4JDriver();

// Basic route
app.get("/", async (req: Request, res: Response) => {
  res.send("Hello, TypeScript + Express!");
  await executeTestQueryGraph();
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
