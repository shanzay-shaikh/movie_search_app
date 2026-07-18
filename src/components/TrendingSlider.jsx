// src/components/TrendingSlider.jsx
import React from "react";

const TrendingSlider = ({ movies, title, onMovieClick, favorites, toggleFavorite }) => {
  return (
    <div className="my-8 px-4">
      {title && (
        <h2 className="text-2xl font-bold mb-4 text-white">{title}</h2>
      )}

      <div className="overflow-x-auto scrollbar-thin-blue">
        <div className="flex gap-4">
          {movies.map((movie) => {
            const isFavorite = favorites?.some((fav) => fav.id === movie.id);
            return (
              <div
                key={movie.id}
                className="min-w-[200px] relative flex-shrink-0 bg-gray-900 rounded-lg shadow-md hover:scale-105 transition duration-300"
              >
                <div onClick={() => onMovieClick(movie)} className="cursor-pointer">
                  <img
                    src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                    alt={movie.title}
                    className="w-full h-72 object-cover rounded-t-lg"
                  />
                </div>

                {/* Heart Icon */}
                <button
                  onClick={() => toggleFavorite(movie)}
                  className="absolute top-2 right-2 text-xl"
                >
                  {isFavorite ? "❤️" : "🤍"}
                </button>

                <div className="p-2 text-white">
                  <h3 className="text-lg font-semibold truncate">{movie.title}</h3>
                  <p className="text-sm">{movie.release_date}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default TrendingSlider;
