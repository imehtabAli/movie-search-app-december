import Header from "./header";
import MovieCard from "./MovieCard";
import { searchMovies } from "../api/tmdb";
import { useState, useEffect } from "react";
import MovieModal from "./MovieModal";


function Home() {
    const [inputValue, setInputValue] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [movies, setMovies] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [selectedMovie, setSelectedMovie] = useState(null);


    useEffect(() => {
        if (!searchTerm) return;

        async function fetchMovies() {
            try {
                setLoading(true);
                setError(null);
                const results = await searchMovies(searchTerm);
                setMovies(results);
            } catch (err) {
                setError("Something went wrong...");
            } finally {
                setLoading(false);
            }
        }
        fetchMovies();
    }, [searchTerm])

    return (
        <>
            <Header inputValue={inputValue} setInputValue={setInputValue} onSearch={() => setSearchTerm(inputValue)} />
            {loading && <p className="loader"></p>}
            {!loading && searchTerm && movies.length === 0 && (
                <p className="empty">No movies found. Try a different search.</p>
            )}

            {!loading && !searchTerm && (
                <p className="empty">Search for a movie to see results.</p>
            )}

            {error && <p>{error}</p>}
            <div className="movies">{movies.filter((movie) => movie.poster_path).map((movie) => (<MovieCard key={movie.id} movie={movie} onClick={() => setSelectedMovie(movie)} />))}</div>
            <MovieModal movie={selectedMovie} onClose={() => setSelectedMovie(null)}
            />

        </>
    )
}

export default Home