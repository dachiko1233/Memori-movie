import React, { createContext, useContext, useEffect, useState } from 'react';

const MoviesContext = createContext();
const KEY = 'bba94175';

function MoviesProvider({ children }, query) {
  const [movies, setMovies] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    async function cardFlip() {}

    cardFlip();
  }, [1000]);

  useEffect(() => {
    async function fetchMovies() {
      try {
        setIsLoading(true);
        setError('');
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&s=${'pirates'}`,
        );

        if (!res.ok) throw new Error(`Somthing wrong fetching ${res.status}`);

        const data = await res.json();
        //show 6 picters
        setMovies(data.Search.slice(0, 6));
        setIsLoading(false);
      } catch (err) {
        console.error(err.message);
      } finally {
        setIsLoading(false);
      }
    }

    fetchMovies();
  }, [query]);

  return (
    <MoviesContext.Provider value={{ movies, error, isLoading }}>
      {children}
    </MoviesContext.Provider>
  );
}

function useMovies() {
  const content = useContext(MoviesContext);

  if (content === undefined)
    throw new Error('Movies context used outside the MoviesProvider');
  return content;
}

export { MoviesProvider, useMovies };
