import css from './MovieGrid.module.css';
import type { Movie } from '../../types/movie';

interface MovieGridProps {
  movies: Movie[];
  onSelect: (id: number) => void;
}

const MovieGrid = ({ movies, onSelect }: MovieGridProps) => {
  return (
    <ul className={css.grid}>
      {movies.map((elem) => (
        <li key={elem.id} onClick={() => onSelect(elem.id)}>
          <div className={css.card}>
            <img
              className={css.image}
              src={`https://image.tmdb.org/t/p/w500${elem.poster_path}`}
              alt={elem.title}
              loading="lazy"
            />
            <h2 className={css.title}>{elem.title}</h2>
          </div>
        </li>
      ))}
    </ul>
  );
};

export default MovieGrid;
