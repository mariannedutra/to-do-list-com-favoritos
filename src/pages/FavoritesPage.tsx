import TaskList from '../components/TaskList';
import { useTasks } from '../contexts/TaskContext';

function Favorites() {
  const { tasks } = useTasks(); // Acessa a mesma lista de tarefas

  // Filtra para mostrar apenas as favoritas
  const favoriteTasks = tasks.filter(task => task.isFavorite);

  return (
    <div>
      <h2>Tarefas Favoritas</h2>
      <TaskList tasks={favoriteTasks} />
    </div>
  );
}

export default Favorites;