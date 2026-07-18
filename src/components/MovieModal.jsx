import React from "react";

const MovieModal = ({ movie, onClose }) => {
  if (!movie) return null;

  const poster = movie.poster_path
    ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-auto animate-fadeIn"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-gradient-to-br from-[#0f172a] to-[#1e293b] rounded-2xl w-full max-w-6xl max-h-[85vh] overflow-y-auto p-6 relative shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] border border-sky-700/40 text-white transition-all duration-300 animate-fadeInUp"
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-white text-3xl font-bold hover:text-sky-400 transition transform hover:scale-125"
          aria-label="Close modal"
        >
          &times;
        </button>

        <div className="flex flex-col lg:flex-row items-center gap-8">
          {/* Poster image */}
          <img
            src={poster}
            alt={movie.title}
            className="w-full lg:w-[35%] max-h-[75vh] object-cover rounded-xl shadow-lg border border-sky-800/30"
          />

          {/* Details */}
          <div className="flex-1 space-y-4 text-left overflow-y-auto pr-2 max-h-[70vh] custom-scroll">
            <h2 className="text-4xl font-extrabold text-sky-400">
              {movie.title}
            </h2>
            <div className="h-1 w-24 bg-sky-500 rounded-full mb-4" />

            <p>
              <span className="text-sky-300 font-semibold">Release Year:</span>{" "}
              {movie.release_date ? movie.release_date.split("-")[0] : "N/A"}
            </p>

            <p>
              <span className="text-sky-300 font-semibold">Rating:</span>{" "}
              {movie.vote_average ? movie.vote_average.toFixed(1) : "N/A"} ⭐
            </p>

            <p>
              <span className="text-sky-300 font-semibold">Genres:</span>{" "}
              {movie.genres && movie.genres.length > 0
                ? movie.genres.map((g) => g.name).join(", ")
                : "N/A"}
            </p>

            <p>
              <span className="text-sky-300 font-semibold">Director:</span>{" "}
              {movie.director || "N/A"}
            </p>

            <p>
              <span className="text-sky-300 font-semibold">Writer:</span>{" "}
              {movie.writer || "N/A"}
            </p>

            <p>
              <span className="text-sky-300 font-semibold">Runtime:</span>{" "}
              {movie.runtime ? `${movie.runtime} min` : "N/A"}
            </p>

            <p>
              <span className="text-sky-300 font-semibold">Overview:</span>{" "}
              <span className="text-gray-300">
                {movie.overview || "No overview available."}
              </span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieModal;
