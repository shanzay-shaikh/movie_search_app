// src/pages/MovieDetail.jsx
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { fetchMovieDetails } from "../api";

const MovieDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
    const getMovie = async () => {
      const data = await fetchMovieDetails(id);
      setMovie(data);
    };
    getMovie();
  }, [id]);

  if (!movie) return <div className="p-6 text-white">Loading...</div>;

  return (
    <div className="p-6 text-white">
      <button
        onClick={() => navigate(-1)}
        className="bg-red-600 px-4 py-2 rounded mb-4"
      >
        ← Back
      </button>

      <div className="flex flex-col md:flex-row gap-6">
        <img
          src={
            movie.poster_path
              ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
              : "/no-image.jpg"
          }
          alt={movie.title}
          className="w-64 rounded shadow-lg"
        />
        <div>
          <h1 className="text-3xl font-bold">{movie.title}</h1>
          <p className="mt-2 text-gray-300">{movie.overview}</p>
          <p className="mt-2">🎭 Genres: {movie.genres?.map(g => g.name).join(", ")}</p>
          <p>📅 Release Date: {movie.release_date}</p>
          <p>🕐 Runtime: {movie.runtime} minutes</p>
        </div>
      </div>
    </div>
  );
};

export default MovieDetail;
