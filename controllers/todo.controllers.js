const Todo = require("../model/todo.model");

 async function getAllTodos(req, res) {
  try {
    const todos = await Todo.find();
    res.status(200).json({ data: todos });
  } catch (error) {
    res.status(500).json({ data: error.message });
  }
}

async function addTodo (req, res) {
  try {
    const newtodo = req.body;
    if (!newtodo.task) {
      return res.status(400).json({ data: "task required" });
    }
    const todo= await Todo.insertOne(newtodo);
    res.status(201).json({ data: todo });
  } catch (error) {
    res.status(500).json({ data: error.message });
  }
}

module.exports={getAllTodos,addTodo}