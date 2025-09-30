import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useTasks } from '../contexts/TaskContext';

function Home() {
  const { tasks } = useTasks(); // Acessa a lista de tarefas do contexto

  return (
    <div>
      <h2>Todas as Tarefas</h2>
      <TaskForm />
      <TaskList tasks={tasks} />
    </div>
  );
}

export default Home;