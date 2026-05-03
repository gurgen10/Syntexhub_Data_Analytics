import express from "express";
import connectDB from "./db.js";
import analyticsRoutes from "./routes/analytics.js";

const app = express();
const port = 3000;

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello, World!");
});

app.use("/api/analytics", analyticsRoutes);

connectDB().then(() => {
    console.log("Connected to MongoDB, starting server...");
    app.listen(port, () => {
        console.log(`Server is running at http://localhost:${port}`);
    })
}).catch((error) => {
    console.error("Failed to connect to MongoDB:", error);
});