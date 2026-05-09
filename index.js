import express from "express";
import cors from "cors";
import "dotenv/config";
import { connectDB } from "./config/db.js";
import notesRoutes from "./Routes/noteRouter.js";

const app = express();
const PORT = process.env.PORT || 8008;

app.use(express.json());
app.use(
  cors({
    origin: "http://localhost:5173",
  }),
);
app.use("/api/notes", notesRoutes);

app.get("/test", (req, res) => {
  res.status(200).send({ message: "THINKBOARD server is running" });
});

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`The server is running at PORT: ${PORT}`);
  });
});
