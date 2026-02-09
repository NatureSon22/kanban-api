import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import boardRouter from "./router/board.js";
import columnRouter from "./router/column.js";
import ngrok from "@ngrok/ngrok";
import errorHandler from "./middleware/errorhandler.js";
import taskRouter from "./router/task.js";

config();

const app = express();

app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/boards", boardRouter);
app.use("/columns", columnRouter);
app.use("/tasks", taskRouter);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log(`Server is running on port ${process.env.PORT}`);

  // ngrok
  //   .connect({ addr: 8080, authtoken_from_env: true })
  //   .then((listener) =>
  //     console.log(`Ingress established at: ${listener.url()}`),
  //   )
  //   .catch((err) => console.error("Error connecting to ngrok:", err));
});
