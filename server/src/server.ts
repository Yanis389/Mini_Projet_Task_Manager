import express from 'express';
import cors from 'cors';

const app = express();
const PORT = 3001;

// --- MIDDLEWARES ---
app.use(cors()); 
app.use(express.json()); 

// --- TYPE DE DONNÉE ---
interface Task {
  id: number;
  label: string;
  isDone: boolean;
}

// --- DONNÉES EN MÉMOIRE ---
let tasks: Task[] = [
  { id: 1, label: "Installer l'environnement React", isDone: true },
  { id: 2, label: "Réussir le Fetch vers l'API", isDone: false },
  { id: 3, label: "Styliser l'application", isDone: false }
];

// --- ROUTES ---

// 1. Accueil
app.get('/', (req, res) => {
  res.send(`
    <div style="font-family: sans-serif; text-align: center; padding: 50px;">
      <h1 style="color: #6c5ce7;">🚀 Serveur TaskVibe Opérationnel</h1>
      <p>L'API est prête ! Vos données sont accessibles ici : 
        <a href="/api/tasks" style="color: #a29bfe; font-weight: bold;">/api/tasks</a>
      </p>
    </div>
  `);
});

// 2. GET 
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// 3. POST : Créer une tâche
app.post('/api/tasks', (req, res) => {
  const newTask: Task = {
    id: Date.now(),
    label: req.body.label,
    isDone: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// 4. PUT : Modifier l'état 
app.put('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = tasks.find(t => t.id === id);
  
  if (task) {
    task.isDone = !task.isDone; 
    res.json(task);
  } else {
    res.status(404).json({ message: "Tâche introuvable" });
  }
});

// 5. DELETE 
app.delete('/api/tasks/:id', (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.status(200).json({ message: "Tâche supprimée" });
});

app.get('/favicon.ico', (req, res) => res.status(204).end());

// --- LANCEMENT ---
app.listen(PORT, () => {
  console.log(`\n================================================`);
  console.log(`🚀 SERVEUR LANCÉ : http://localhost:${PORT}`);
  console.log(`📡 TESTER LES DONNÉES : http://localhost:${PORT}/api/tasks`);
  console.log(`================================================\n`);
});