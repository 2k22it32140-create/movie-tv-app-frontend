import React from "react";
import { useNavigate } from "react-router-dom";

const MovieCard = ({ movie }) => {
  const navigate = useNavigate();

  // Prevent crash if movie is undefined
  if (!movie) return null;

  const posterUrl = movie.poster_path
    ? "https://image.tmdb.org/t/p/w500" + movie.poster_path
    : "https://via.placeholder.com/500x750?text=No+Image";

  return (
    <div
      className="bg-gray-800 text-white rounded overflow-hidden shadow-lg hover:scale-105 transition-transform duration-200 cursor-pointer"
      onClick={() => navigate(`/movie/${movie.id}`)}
    >
      <img
        src={posterUrl}
        alt={movie.title || movie.name || "No Title"}
        loading="lazy"
      />
      <div className="p-2">
        <h2 className="font-bold">{movie.title || movie.name || "No Title"}</h2>
        <p>Rating: {movie.vote_average ?? "N/A"}</p>
      </div>
    </div>
  );
};

export default MovieCard;
