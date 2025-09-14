import express from "express";
import notesRoutes from "./routes/notesRoutes.js";

const app = express();
app.use("/notes", notesRoutes);

app.listen(3000, () => console.log("Server running on port 3000"));