require("dotenv").config();

const express = require("express");
const cors = require("cors");

const database = require("./config/database");
const graphRoutes = require("./routes/graphRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", async function (req, res) {
const databaseConnected = await database.verifyConnection();

if (!databaseConnected) {
return res.status(503).json({
success: false,
server: "running",
database: "unavailable",
message: "Graph database is unavailable."
});
}

res.json({
success: true,
server: "running",
database: "connected"
});
});

app.use("/api", graphRoutes);

app.use(function (req, res) {
res.status(404).json({
success: false,
message: "API endpoint not found."
});
});

const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, async function () {
console.log("----------------------------------------");
console.log("WEXA AI CognoDB API");
console.log("----------------------------------------");
console.log("Server running on port " + PORT);

await database.verifyConnection();
});

async function shutdown(signal) {
console.log(signal + " received. Shutting down...");

server.close(async function () {
await database.closeDriver();
console.log("Server stopped.");
process.exit(0);
});
}

process.on("SIGINT", function () {
shutdown("SIGINT");
});

process.on("SIGTERM", function () {
shutdown("SIGTERM");
});
