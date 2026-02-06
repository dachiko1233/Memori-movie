import React from 'react';
import { useMovies } from './Context/MoviesContext';
import Styles from './MovieMain.module.css';

export default function MovieMain() {
  const { movies } = useMovies();

  return (
    <div className={Styles.container}>
      <ul className={Styles.main}>
        {movies.map((movie) => (
          <li key={movie.imdbID}>
            <img src={movie.Poster} />
          </li>
        ))}
      </ul>
    </div>
  );
}
