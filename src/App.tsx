import { Routes, Route } from 'react-router-dom';
import Home from './pages/HomePage';
import Favorites from './pages/FavoritesPage';
import Header from './components/Header';

function App() {

  return (
    <>
      <Header />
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