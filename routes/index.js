import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool  from "../src/config/db.js";
import userRoutes from "./userRoutes.js";
import errorHandling from "../middlewares/errorHandler.js";
import createUserTable from "../data/createUser.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;

app.use(express.json());
app.use(cors());

//Routes
app.use("/api", userRoutes);
app.use(errorHandling);

createUserTable();
// tests
app.get("/", async (req, res) => {
    const result = await pool.query("SELECT NOW()");
    res.send("The bd is running...:", result.rows[0]);
});
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});