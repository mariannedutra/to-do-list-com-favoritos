import { Routes, Route } from 'react-router-dom';
import Home from './pages/HomePage';
import Favorites from './pages/FavoritesPage';
import Header from './components/Header';
import Notification from './components/Notification'; // <-- Importar
import { useTasks } from './contexts/TaskContext'; // <-- Importar

function App() {
  const { notification } = useTasks(); // <-- Consumir

  return (
    <>
      <Header />
      {/* Exibe a notificação aqui para que ela apareça em todas as páginas */}
      <Notification message={notification} />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/favoritos" element={<Favorites />} />
        </Routes>
      </main>
    </>
  );
}

export default App;