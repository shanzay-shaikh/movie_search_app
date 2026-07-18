import React, { useEffect, useState } from "react";
import {
  fetchTrendingMovies,
  fetchNewReleases,
  searchMovies,
  fetchMovieDetails,
  fetchMovieCredits,
} from "../api";
import { FaArrowLeft } from "react-icons/fa";

import MovieModal from "../components/MovieModal";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import TrendingSlider from "../components/TrendingSlider";
import Footer from "../components/Footer";

const Home = () => {
  const [trendingMovies, setTrendingMovies] = useState([]);
  const [newReleases, setNewReleases] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedMovie, setSelectedMovie] = useState(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isSearching, setIsSearching] = useState(false);
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem("favorites");
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Error parsing favorites", error);
      return [];
    }
  });

  useEffect(() => {
    fetchTrendingMovies().then(setTrendingMovies);
    fetchNewReleases().then(setNewReleases);
  }, []);

  // ✅ Stop body scroll when search overlay is open
  useEffect(() => {
    document.body.style.overflow = isSearching ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isSearching]);

  // ✅ Fix: Prevent auto re-opening search after close
  useEffect(() => {
    if (!searchTerm.trim() && activeCategory === "All") {
      setSearchResults([]);
      setIsSearching(false);
      return;
    }

    const timer = setTimeout(() => {
      const query = activeCategory !== "All" ? activeCategory : searchTerm;
      searchMovies(query).then((results) => {
        setSearchResults(results);
        setIsSearching(true);
      });
    }, 500);

    return () => clearTimeout(timer);
  }, [searchTerm, activeCategory]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (movie) => {
    const isFav = favorites.some((fav) => fav.id === movie.id);
    if (isFav) {
      setFavorites(favorites.filter((fav) => fav.id !== movie.id));
    } else {
      setFavorites([...favorites, movie]);
    }
  };

  const handleMovieClick = async (movie) => {
    try {
      const details = await fetchMovieDetails(movie.id);
      const credits = await fetchMovieCredits(movie.id);

      const directors = credits?.crew
        .filter((member) => member.job === "Director")
        .map((d) => d.name);

      const writers = credits?.crew
        .filter(
          (member) => member.job === "Writer" || member.job === "Screenplay"
        )
        .map((w) => w.name);

      setSelectedMovie({
        ...details,
        director: directors.length ? directors.join(", ") : "N/A",
        writer: writers.length ? writers.join(", ") : "N/A",
      });
    } catch (error) {
      console.error("Error fetching movie details:", error);
    }
  };

  const handleSearch = () => {
    setActiveCategory("All");
    if (!searchTerm.trim()) {
      setSearchResults([]);
      setIsSearching(false);
    } else if (!isSearching) {
      searchMovies(searchTerm).then((results) => {
        setSearchResults(results);
        setIsSearching(true);
      });
    }
  };

  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    if (category === "All") {
      setSearchTerm("");
      setSearchResults([]);
      setIsSearching(false);
    } else {
      setSearchTerm(category);
    }
  };

  const closeSearch = () => {
    setIsSearching(false);
    setSearchResults([]);
    setSearchTerm("");
    setActiveCategory("All");
  };

  const renderStars = (rating) => {
    const stars = [];
    const filledStars = Math.round(rating / 2);
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <svg
          key={i}
          className={`w-6 h-6 inline ${
            i <= filledStars ? "text-yellow-400" : "text-gray-600"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.975a1 1 0 00.95.69h4.178c.969 0 1.371 1.24.588 1.81l-3.384 2.455a1 1 0 00-.364 1.118l1.286 3.974c.3.921-.755 1.688-1.54 1.118l-3.384-2.455a1 1 0 00-1.176 0l-3.384 2.455c-.784.57-1.838-.197-1.54-1.118l1.286-3.974a1 1 0 00-.364-1.118L2.045 9.402c-.783-.57-.38-1.81.588-1.81h4.178a1 1 0 00.95-.69l1.288-3.975z" />
        </svg>
      );
    }
    return stars;
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen relative overflow-x-hidden w-full">
      <Navbar
        searchQuery={searchTerm}
        setSearchQuery={setSearchTerm}
        handleSearch={handleSearch}
      />

      <Hero
        searchQuery={searchTerm}
        setSearchQuery={setSearchTerm}
        handleSearch={handleSearch}
        categories={["All", "Action", "Comedy", "Adventure", "Other"]}
        activeCategory={activeCategory}
        onCategorySelect={handleCategorySelect}
      />

      {isSearching && (
        <div className="fixed inset-0 bg-black bg-opacity-95 z-40 overflow-y-scroll overflow-x-hidden px-4 md:px-6 pt-24 pb-6 h-screen custom-scrollbar">
          <button
            onClick={closeSearch}
            className="mb-6 flex items-center gap-2 px-4 py-2 border border-gray-600 hover:bg-gray-800 text-white rounded-md font-semibold transition w-max"
          >
            <FaArrowLeft /> Back
          </button>

          <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wide drop-shadow-lg">
            New Releases
          </h2>

          {searchResults.length === 0 ? (
            <p>No results found.</p>
          ) : (
            <div className="flex flex-col space-y-6 w-full">
              {searchResults.map((movie) => (
                <div
                  key={movie.id}
                  onClick={() => handleMovieClick(movie)}
                  className="cursor-pointer flex space-x-5 bg-gray-900 rounded-md p-3 hover:bg-gray-700 transition w-full max-w-none border border-blue-500 shadow-[0_0_10px_2px_rgba(59,130,246,0.7)]"
                >
                  {movie.poster_path ? (
                    <img
                      src={`https://image.tmdb.org/t/p/w154${movie.poster_path}`}
                      alt={movie.title}
                      className="w-24 rounded-md object-cover"
                    />
                  ) : (
                    <div className="w-24 h-36 bg-gray-800 rounded-md flex items-center justify-center text-xs text-center text-gray-500">
                      No Image
                    </div>
                  )}
                  <div className="flex-grow">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-semibold">{movie.title}</h3>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleFavorite(movie);
                        }}
                        className="text-xl ml-4"
                      >
                        {favorites.some((fav) => fav.id === movie.id)
                          ? "❤️"
                          : "🤍"}
                      </button>
                    </div>
                    <p className="text-gray-400">{movie.release_date}</p>
                    <p className="mt-2 text-gray-300 line-clamp-3">
                      {movie.overview || "No description available."}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {!isSearching && (
        <>
          <div className="pt-10 pb-6 animate-fadeIn w-full px-4 md:px-6">
            <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wide drop-shadow-lg">
              Trending Movies
            </h2>
            <div className="overflow-x-auto scrollbar-thin-blue">
              <TrendingSlider
                movies={trendingMovies}
                onMovieClick={handleMovieClick}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </div>
          </div>

          <div className="relative mt-10 w-full px-4 md:px-6 flex flex-col md:flex-row items-center md:items-stretch h-auto md:h-[600px] gap-0">
            <div className="md:w-2/5 w-full max-w-lg bg-black bg-opacity-60 p-6 rounded-md flex flex-col justify-center">
              <h2 className="text-4xl font-bold mb-3">Interstellar</h2>
              <div className="flex items-center mb-3">
                {renderStars(8.6)}
                <span className="ml-3 text-yellow-400 font-semibold text-lg">
                  8.6 / 10
                </span>
              </div>
              <p
                className="text-gray-300 leading-relaxed mb-6 overflow-hidden"
                style={{
                  display: "-webkit-box",
                  WebkitLineClamp: 5,
                  WebkitBoxOrient: "vertical",
                }}
              >
                The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.
              </p>
              <div className="mt-2 inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/30 text-blue-300 px-5 py-2.5 rounded-full font-medium tracking-wide w-max shadow-[0_0_15px_rgba(59,130,246,0.2)]">
                <span>Featured Masterpiece</span>
              </div>
            </div>

            <div
              className="md:w-3/5 w-full h-[300px] md:h-full bg-cover bg-center rounded-md bg-gray-800"
              style={{
                backgroundImage: `url(https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg)`,
              }}
            />
          </div>

          <div className="pt-16 pb-6 animate-fadeIn w-full px-4 md:px-10">
            <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wide drop-shadow-lg">
              New Releases
            </h2>
            <div className="overflow-x-auto scrollbar-thin-blue">
              <TrendingSlider
                movies={newReleases}
                onMovieClick={handleMovieClick}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            </div>
          </div>

          <div className="pt-16 pb-6 animate-fadeIn w-full px-4 md:px-10">
            <h2 className="text-3xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 tracking-wide drop-shadow-lg">
              Your Favorites
            </h2>
            {favorites.length > 0 ? (
              <TrendingSlider
                movies={favorites}
                onMovieClick={handleMovieClick}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
              />
            ) : (
              <p className="text-gray-400">
                You have no favorite movies yet.
              </p>
            )}
          </div>
        </>
      )}

      {selectedMovie && (
        <MovieModal
          movie={selectedMovie}
          onClose={() => setSelectedMovie(null)}
        />
      )}

      <Footer />
    </div>
  );
};

export default Home;
