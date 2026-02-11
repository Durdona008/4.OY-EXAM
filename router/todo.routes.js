const router = require("express").Router();
const authorization= require("../middleware/authorization");
const {
  getTodos,
  getAllTodos,
  getStats,
  addTodo,
  toggleTodo,
  deleteCompleted,
  updateTodo,

} = require("../controller/todo.controller");

todoRouter.get("/todos", authorization, getAllTodos)
todoRouter.delete("/todos", authorization, deleteCompleted)
todoRouter.add("/todos", authorization, addTodo)
todoRouter.update("/todos", authorization, updateTodo)
todoRouter.get("/todos", authorization, getStats)
todoRouter.post("/todos", authorization, getTodos)
todoRouter.patch("/todos", authorization, toggleTodo)
module.exports = router;