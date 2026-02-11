const { readFile, writeFile } = require("../API/file.system");

const TODO_FILE = "todos.json";

// GET
const getTodos = (req, res) => {
  const todos = readFile(TODO_FILE);
  const userTodos = todos.filter(t => t.userId === req.user.id);
  res.json(userTodos);
};

//GET ALL
const getAllTodos = (req, res) => {
  try {
    const todos = read_file("todo.json");

    const myTodos = todos.filter((t) => t.userId === req.user.id);

    res.status(200).json(myTodos);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};


//UPDATE
const updateTodo = (req, res) => {
  try {
    const { id } = req.params;
    const { title, status } = req.body;

    const todos = read_file("todos.json");

    const founded = todos.find(
      t => t.id === id && t.userId === req.user.id
    );

    if (!founded) {
      return res.status(404).json({ message: "Todo not found" });
    }

    founded.title = title ?? founded.title;
    founded.status = status ?? founded.status;

    write_file("todos.json", todos);

    res.status(200).json(founded);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

//GET STATS
const getStats = (req, res) => {
  try {
    const todos = read_file("todos.json");
    const myTodos = todos.filter(t => t.userId === req.user.id);

    const total = myTodos.length;
    const completed = myTodos.filter(
      t => t.status === "completed"
    ).length;

    res.status(200).json({
      message: `${completed} of ${total} tasks done`,
      total,
      completed
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};








// POST
const addTodo = (req, res) => {
  const { text } = req.body;
  const todos = readFile(TODO_FILE);

  const newTodo = {
    id: Date.now(),
    text,
    completed: false,
    userId: req.user.id
  };

  todos.push(newTodo);
  writeFile(TODO_FILE, todos);

  res.status(201).json(newTodo);
};

// PUT
const toggleTodo = (req, res) => {
  const { id } = req.params;
  const todos = readFile(TODO_FILE);

  const updated = todos.map(todo =>
    todo.id == id && todo.userId === req.user.id
      ? { ...todo, completed: !todo.completed }
      : todo
  );

  writeFile(TODO_FILE, updated);
  res.json({ message: "Todo updated" });
};





// DELETE completed
const deleteCompleted = (req, res) => {
  const todos = readFile(TODO_FILE);

  const filtered = todos.filter(
    t => !(t.completed && t.userId === req.user.id)
  );

  writeFile(TODO_FILE, filtered);
  res.json({ message: "Completed todos deleted" });
};

module.exports = {
  getTodos,
  getAllTodos,
  getStats,
  addTodo,
  toggleTodo,
  deleteCompleted,
  updateTodo,
};