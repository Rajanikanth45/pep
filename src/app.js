import express from "express";
import userRoutes from "./routes/user.routes.js";
const app = express();

app.use(express.json()); //APP-level middleware

app.get("/", (req, res) => {
    res.send("Welcome to User Management API");
});

app.use("/users", userRoutes);

export default app;