import React from "react";

const MovieCard = ({ movie, onClick }) => {
  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div
      className="bg-white shadow rounded overflow-hidden hover:scale-105 transition cursor-pointer"
      onClick={() => onClick(movie)}
    >
      <img
        src={poster}
        alt={movie.title}
        className="w-full h-[350px] object-cover"
      />
      <div className="p-3">
        <h3 className="font-semibold text-lg">{movie.title}</h3>
        <p className="text-sm text-gray-600">⭐ {movie.vote_average}</p>
      </div>
    </div>
  );
};

export default MovieCard;
