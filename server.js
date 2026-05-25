const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


// MongoDB Connection
mongoose.connect("mongodb://127.0.0.1:27017/todoDB")
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log(err));


// Import Model
const Task = require("./models/Task");


// Get Tasks
app.get("/tasks", async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});


// Add Task
app.post("/tasks", async (req, res) => {

    const newTask = new Task({
        name: req.body.name,
        description: req.body.description
    });

    await newTask.save();

    res.json(newTask);
});


// Toggle Complete
app.put("/tasks/:id", async (req, res) => {

    const task = await Task.findById(req.params.id);

    task.completed = !task.completed;

    await task.save();

    res.json(task);
});


// Delete Task
app.delete("/tasks/:id", async (req, res) => {

    await Task.findByIdAndDelete(req.params.id);

    res.json({
        message: "Task Deleted"
    });
});


app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});