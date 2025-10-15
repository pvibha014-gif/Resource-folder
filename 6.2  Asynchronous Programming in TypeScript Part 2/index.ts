// set up a server

import express from 'express';


const app = express();
const port = 3000;
app.use(express.json());

// ✅ Then: any debug middleware
app.use((req, res, next) => {
  console.log("Middleware triggered");
  console.log("Headers:", req.headers);
  console.log("Method:", req.method);
  next();
});

interface Todo{
  id: number;
  title: string;
  completed: boolean;

}
let todos: Todo[] = [
];

let idcounter = 1;

// get all todos

app.get('/todos', (req, res) =>{
res.json(todos);
})

// get todo by id

app.get('/todos/:id', (req,res)=>{
  const id = parseInt(req.params.id);
  const todo = todos.find(t=>t.id == id);
  if(!todo) return res.status(404).json({message: 'todo not found'});
  res.json(todo);
})

//post new todo

// POST new todo
app.post('/todos', (req, res) => {
  const body = req.body;
  console.log("Received body:", body);

  if (!body || typeof body.title !== "string" || body.title.trim() === "") {
    return res.status(400).json({ message: "title is required" });
  }

  const newTodo: Todo = {
    id: idcounter++,
    title: body.title,
    completed: false
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});


// put update todo

app.put('/todos/:id', (req, res) => {
  console.log("🔍 Raw body:", JSON.stringify(req.body));
  console.log("🔍 Body keys:", Object.keys(req.body));
  const id = parseInt(req.params.id);
  const todo = todos.find(t => t.id === id);

  if (!todo) {
    return res.status(404).json({ message: "todo not found" });
  }

  console.log("🟡 Before update:", todo);
  console.log("📦 Received body:", req.body);

  const { title, completed } = req.body;

  if (typeof title === "string") {
    todo.title = title;
  }

  if (typeof completed === "boolean") {
    todo.completed = completed;
  }

  console.log("🟢 After update:", todo);

  res.json(todo);
});


// delete todo


app.delete('/todos/:id', (req,res)=>{
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if(index === -1) return res.status(404).json({message:" todo not found"});

  todos.splice(index, 1);
res.json({message: 'todo deleted'});

})


app.listen(port, ()=>{
  console.log(`server running at http://localhost: ${port}`);
})