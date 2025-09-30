import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";


// pages/MovieDetailsPage.js
import tmdbAPI from "../service/tmdbAPI"; 





const MovieDetailsPage = () => {
  const { id } = useParams();
  const [movie, setMovie] = useState(null);

  useEffect(() => {
  const fetchMovieDetails = async () => {
    try {
      const response = await tmdbAPI.get(`/movie/${id}`);
      setMovie(response.data);
    } catch (error) {
      console.error("Error fetching movie details:", error);
    }
  };

  fetchMovieDetails();
}, [id]);


  if (!movie) return <div className="text-white p-4">Loading...</div>;

  return (
    <div className="p-4 bg-gray-900 text-white min-h-screen">
      <h1 className="text-4xl font-bold mb-4">{movie.title}</h1>
      <img src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`} alt={movie.title} className="mb-4" />
      <p className="mb-2"><strong>Release Date:</strong> {movie.release_date}</p>
      <p className="mb-2"><strong>Rating:</strong> {movie.vote_average}</p>
      <p><strong>Overview:</strong> {movie.overview}</p>
    </div>
  );
};

export default MovieDetailsPage;
