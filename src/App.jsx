import { useEffect, useState } from "react";
import AddTask from "./components/AddTask";
import Tasks from "./components/Tasks";

function App() {
  const [tasks, setTasks] = useState(
    JSON.parse(localStorage.getItem('tasks')) || []
  );

  useEffect (() => {
    const savedTasks = JSON.parse(localStorage.getItem('tasks'));
    if (savedTasks && savedTasks.length > 0) {
      return;
    }
    
    const fetchTasks = async () => {
      //chamar a api
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=3', {
        method: 'GET',
      });
    
      //pegar os dados que ela retornar
      const data = await response.json();

      //persistir esses dados no useState
      setTasks(data)

    }
    fetchTasks();
    }, []);

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function onTaskClick(taskId) {
    const newTasks = tasks.map(task =>{
      // preciso atualizar essa tarefa
      if (task.id === taskId) {
        return {...task,isCompleted: !task.isCompleted}
      }

      //Nao preciso atualizar essa tarefa
      return task
    });

    setTasks(newTasks);
  }

  function onDeleteTaskClick(taskId) {
    const newTasks = tasks.filter(task => task.id !== taskId);
    
    setTasks(newTasks);
  }

  function onAddTaskSubmit (title, description) {
    const newTask = {
      id: Date.now(),
      title, 
      description,
      isCompleted: false,
    };
    setTasks([...tasks, newTask]);
  }
  

  //State(Estado) é uma forma de armazenar dados que podem ser alterados.
  return (
    <div className="min-w-screen min-h-screen bg-slate-300 flex justify-center p-6">
      <div className="w-[500px] space-y-4 break-words">
        <h1 className= "text-3xl text-black-800 font-bold text-center"> 
          Gerenciador de Tarefas 
        </h1>
        <AddTask onAddTaskSubmit={onAddTaskSubmit} />
        <Tasks
          tasks={tasks} 
          onTaskClick={onTaskClick} 
          onDeleteTaskClick={onDeleteTaskClick}
        />
      </div>

    </div>
  )

}

export default App;