import { BrowserRouter, Route, Routes } from 'react-router-dom';
import MovieMain from './MovieMain';
import { MoviesProvider } from './Context/MoviesContext';

function App() {
  return (
    <MoviesProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MovieMain />} />
        </Routes>
      </BrowserRouter>
    </MoviesProvider>
  );
}

export default App;
