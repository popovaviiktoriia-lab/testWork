import express from 'express';
import MongoDB from './MongoDB.js';
import cors from "cors";
import cookieParser from "cookie-parser";

//routes
import studentRoute from './routes/studentRoute.js';
import courseRoute from './routes/courseRoute.js';

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));

app.use(cookieParser());
app.use(express.json());

const PORT = 5000;

MongoDB();

app.get("/", (req, res) => {
  res.json("HELLO SERVER");
});

app.use('/api/student', studentRoute);
app.use('/api/course', courseRoute);

app.listen(PORT, () => {
  console.log(`Server runs on: http://localhost:${PORT}`);
});
