const { default: mongoose } = require("mongoose");

const todoSchema = new mongoose.Schema({
  task: { type: String, required: true },
  isDone: { type: Boolean, default: false },
});
const Todo = mongoose.model("todo", todoSchema);


module.exports=Todo