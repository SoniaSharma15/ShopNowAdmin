import express from "express"
import cors from "cors"
import connectDb from "./utils/db.js"
import UserRoutes from "./routes/UserRoutes.js"

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // for parsing application/x-www-form-urlencoded
const corsOptions={
  origin:"http://localhost:5173"
}
app.use(cors(corsOptions))
app.use("/assets", express.static("assets"));
app.use("/api/user",UserRoutes)
// app.use("/api/",)

app.listen(7000, () => {
  connectDb();
  console.log("Server Started");
});
 