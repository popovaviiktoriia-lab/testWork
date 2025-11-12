import express from 'express';
import MongoDB from './MongoDB.js';
import cors from "cors";
import { Server } from "socket.io";
import http from "http";            
//routes
import studentRoute from './routes/studentRoute.js'
import courseRoute from './routes/courseRoute.js'

const app = express();

app.use(cors())

const PORT = 5000;
const server = http.createServer(app);

MongoDB()
app.use(express.json());
app.get("", (req, res) => {
  res.json("HELLO SERVER")
});

app.use('/api/student', studentRoute)
app.use('/api/course', courseRoute)

const io = new Server(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PATCH"]
  }
});

io.on("connection", (socket) => {
  console.log("Пользователь подключился:", socket.id);

  socket.on("subscriber", (data) => {
    io.emit("messageReceived", {
      message: `Новый подписчик на курс ${data.courseId}`,
      data,
    });
  });

  socket.on("disconnect", () => {
    console.log("Пользователь отключился:", socket.id);
  });})

server.listen(PORT, () => {
  console.log(`Server runs on: http://localhost:${PORT}`);
});
