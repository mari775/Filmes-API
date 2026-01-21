import { useEffect, useState, useRef } from "react";
import { 
    Container, 
    Movie, 
    MovieList, 
    Btn, 
    GenreFilter, 
    FilterContainer, 
    FilterHeader, 
    ClearFilters,
    LoadingContainer,
    NoResults,
    SelectedGenres,
    GenreLabel
} from "./style";
import { Link } from "react-router-dom";

function Home() {
    const imagePath = "https://image.tmdb.org/t/p/w500";

    const [movies, setMovies] = useState([]);
    const [genres, setGenres] = useState([]);
    const [selectedGenres, setSelectedGenres] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    
    const genreScrollRef = useRef(null);

    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        fetch(`https://api.themoviedb.org/3/genre/movie/list?api_key=${KEY}&language=pt-BR`)
            .then((res) => res.json())
            .then((data) => setGenres(data.genres))
            .catch((err) => console.error(err));
    }, [KEY]);

    useEffect(() => {
        setIsLoading(true);
        const genreString = selectedGenres.join(",");
        const url =
            selectedGenres.length > 0
                ? `https://api.themoviedb.org/3/discover/movie?api_key=${KEY}&with_genres=${genreString}&language=pt-BR&sort_by=popularity.desc`
                : `https://api.themoviedb.org/3/movie/popular?api_key=${KEY}&language=pt-BR&page=1`;

        fetch(url)
            .then((response) => response.json())
            .then((data) => {
                setMovies(data.results || []);
                setIsLoading(false);
            })
            .catch((err) => {
                console.error(err);
                setIsLoading(false);
                setMovies([]);
            });
    }, [KEY, selectedGenres]);

    function handleGenreChange(e) {
        const genreId = Number(e.target.value);
        if (selectedGenres.includes(genreId)) {
            setSelectedGenres(selectedGenres.filter((id) => id !== genreId));
        } else {
            setSelectedGenres([...selectedGenres, genreId]);
        }
    }

    function clearAllFilters() {
        setSelectedGenres([]);
    }

    function getSelectedGenreNames() {
        return genres
            .filter(genre => selectedGenres.includes(genre.id))
            .map(genre => genre.name);
    }

    function scrollGenres(direction) {
        if (genreScrollRef.current) {
            const scrollAmount = 200;
            genreScrollRef.current.scrollLeft += direction === 'left' ? -scrollAmount : scrollAmount;
        }
    }

    return (
        <Container>
            <h1>Filmes <span>Populares</span></h1>

            <FilterContainer>
                <FilterHeader>
                    <h2>Filtrar por <span>Gênero</span></h2>
                    {selectedGenres.length > 0 && (
                        <ClearFilters onClick={clearAllFilters}>
                            Limpar ({selectedGenres.length})
                        </ClearFilters>
                    )}
                </FilterHeader>
                
                <GenreFilter>
                    <button 
                        className="scroll-btn left" 
                        onClick={() => scrollGenres('left')}
                        aria-label="Scroll para esquerda"
                    >
                        ←
                    </button>
                    
                    <div className="genre-scroll-container" ref={genreScrollRef}>
                        {genres.map((genre) => (
                            <GenreLabel key={genre.id} htmlFor={`genre-${genre.id}`}>
                                <input
                                    id={`genre-${genre.id}`}
                                    type="checkbox"
                                    value={genre.id}
                                    onChange={handleGenreChange}
                                    checked={selectedGenres.includes(genre.id)}
                                />
                                {genre.name}
                            </GenreLabel>
                        ))}
                    </div>
                    
                    <button 
                        className="scroll-btn right" 
                        onClick={() => scrollGenres('right')}
                        aria-label="Scroll para direita"
                    >
                        →
                    </button>
                </GenreFilter>

                {selectedGenres.length > 0 && (
                    <SelectedGenres>
                        <small>
                            Gêneros selecionados: {getSelectedGenreNames().join(', ')}
                        </small>
                    </SelectedGenres>
                )}
            </FilterContainer>

            {isLoading ? (
                <LoadingContainer>
                    <p>Carregando filmes...</p>
                </LoadingContainer>
            ) : (
                <MovieList>
                    {movies.length > 0 ? (
                        movies.map((movie) => (
                            <Movie key={movie.id}>
                                {movie.poster_path ? (
                                    <img 
                                        src={`${imagePath}${movie.poster_path}`} 
                                        alt={movie.title}
                                        onError={(e) => {
                                            e.target.src = 'https://via.placeholder.com/200x280/eaeaea/7f8c8d?text=Sem+Imagem';
                                        }}
                                    />
                                ) : (
                                    <img 
                                        src="https://via.placeholder.com/200x280/eaeaea/7f8c8d?text=Sem+Imagem" 
                                        alt="Imagem não disponível"
                                    />
                                )}
                                <span>{movie.title}</span>
                                <Link to={`/${movie.id}`}>
                                    <Btn>Ver Detalhes</Btn>
                                </Link>
                            </Movie>
                        ))
                    ) : (
                        <NoResults>
                            <p>
                                Nenhum filme encontrado para os filtros selecionados.
                                <br />
                                Tente selecionar outros gêneros!
                            </p>
                        </NoResults>
                    )}
                </MovieList>
            )}
        </Container>
    );
}

export default Home;