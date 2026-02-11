const express = require("express");
const cors = require("cors");

const authRoutes = require("./router/auth.routes");
const todoRoutes = require("./router/todo.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.set("view engine", "ejs")

app.get("/", (req, res) => {
  res.render("index");
})

app.use("/API/auth", authRoutes);
app.use("/API/todos", todoRoutes);

const PORT=process.env.PORT || 3000

app.listen(PORT, () => {
  console.log("Server running at", PORT);
});