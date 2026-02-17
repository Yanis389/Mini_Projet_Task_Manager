const API_BASE = '/api/tasks';

export const getAllTasks = async () => {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Erreur lors de la récupération des tâches");
  return res.json();
};

export const createTask = async (label: string) => {
  const res = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ label })
  });
  if (!res.ok) throw new Error("Erreur lors de la création");
  return res.json();
};

export const toggleTask = async (id: number) => {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'PUT' });
  if (!res.ok) throw new Error("Erreur lors de la modification");
  return res.json();
};

export const deleteTask = async (id: number) => {
  const res = await fetch(`${API_BASE}/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error("Erreur lors de la suppression");
  return true;
};