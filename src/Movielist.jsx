export default function MovieList({ movies }) {
  return (
    <>
      {movies
        .filter((m) => m.poster_path)
        .map((movie) => (
          <div
            key={movie.id}
            className=" movie-card relative rounded-2xl overflow-hidden bg-white/5 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl"
          >
            <img
              src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
              alt={movie.title}
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="movie-info">
              <h3 className="text-lg font-semibold mb-1">{movie.title}</h3>
              <p className="text-sm text-gray-300">
                {movie.release_date} • ⭐ {movie.vote_average}
              </p>

              <div className="movie-actions mt-3">
                <p className="text-sm">{movie.overview}</p>
              </div>
            </div>
          </div>
        ))}
    </>
  );
}
