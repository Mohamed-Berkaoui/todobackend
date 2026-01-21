const express = require("express");
const connectToDb = require("./utils/dbConnection");
const { getAllTodos, addTodo } = require("./controllers/todo.controllers");

const app = express();
app.use(express.json());

/**
 * @url /
 * @method get
 * @description get all todos
 */
app.get("/",getAllTodos);
/**
 * @url /
 * @method post
 * @description add new todo
 */
app.post("/",addTodo );

app.listen(3000, function () {
connectToDb()
  console.log("server runing");
});
