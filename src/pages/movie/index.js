import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import "./styles.css";

const Movie = () => {
    const { id } = useParams();
    const imagePath = "https://image.tmdb.org/t/p/w500";

    const [movie, setMovie] = useState([]);
    const [trailer, setTrailer] = useState(null);
    const [showTrailer, setShowTrailer] = useState(false);
    const [loading, setLoading] = useState(true);
    const KEY = process.env.REACT_APP_KEY;

    useEffect(() => {
        setLoading(true);
        
        fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${KEY}&language=pt-BR`)
            .then((response) => response.json())
            .then((data) => {
                setMovie(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Erro ao carregar filme:", error);
                setLoading(false);
            });

        fetch(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=${KEY}&language=pt-BR`)
            .then((response) => response.json())
            .then((data) => {
                const trailers = data.results;
                const youtubeTrailer = trailers.find(
                    (video) => video.type === "Trailer" && video.site === "YouTube"
                );
                if (youtubeTrailer) {
                    setTrailer(youtubeTrailer.key);
                }
            })
            .catch((error) => console.error("Erro ao carregar trailer:", error));
    }, [id, KEY]);

    const handleTrailerToggle = () => {
        setShowTrailer(!showTrailer);
    };

    if (loading) {
        return (
            <div className="loading-container">
                <div className="loading-spinner"></div>
                <p>Carregando filme...</p>
            </div>
        );
    }

    return (
        <div className="movie-page">
            <nav className="movie-nav">
                <div className="nav-content">
                    <Link to="/" className="back-button">
                        ← Voltar para Home
                    </Link>
                    <h1 className="page-title">Detalhes do Filme</h1>
                </div>
            </nav>
            
            <div className="movie-container">
                <div className="movie-poster-section">
                    {movie.poster_path ? (
                        <img
                            className="movie-poster"
                            src={`${imagePath}${movie.poster_path}`}
                            alt={movie.title}
                        />
                    ) : (
                        <div className="no-poster">
                            <span>Sem imagem</span>
                        </div>
                    )}
                    
                    <div className="movie-quick-info">
                        <div className="info-item">
                            <span className="info-label">Lançamento</span>
                            <span className="info-value">{movie.release_date}</span>
                        </div>
                        
                        {movie.runtime && (
                            <div className="info-item">
                                <span className="info-label">Duração</span>
                                <span className="info-value">{movie.runtime} minutos</span>
                            </div>
                        )}
                        
                        {movie.vote_average && (
                            <div className="info-item">
                                <span className="info-label">Avaliação</span>
                                <span className="info-value rating">
                                    ⭐ {movie.vote_average.toFixed(1)}/10
                                </span>
                            </div>
                        )}
                        
                        <div className="info-item">
                            <span className="info-label">Status</span>
                            <span className="info-value status">{movie.status}</span>
                        </div>
                    </div>
                </div>
                
                <div className="movie-details-section">
                    <div className="movie-header">
                        <h1 className="movie-title">{movie.title}</h1>
                        {movie.tagline && (
                            <p className="movie-tagline">"{movie.tagline}"</p>
                        )}
                    </div>
                    
                    <div className="movie-overview">
                        <h3>Sinopse</h3>
                        <p className="movie-description">{movie.overview}</p>
                    </div>
                    
                    {movie.genres && movie.genres.length > 0 && (
                        <div className="movie-genres">
                            <h3>Gêneros</h3>
                            <div className="genre-list">
                                {movie.genres.map((genre) => (
                                    <span key={genre.id} className="genre-tag">
                                        {genre.name}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    {movie.production_companies && movie.production_companies.length > 0 && (
                        <div className="production-companies">
                            <h3>Produtoras</h3>
                            <div className="companies-list">
                                {movie.production_companies.slice(0, 3).map((company) => (
                                    <div key={company.id} className="company">
                                        {company.logo_path ? (
                                            <img 
                                                src={`${imagePath}${company.logo_path}`}
                                                alt={company.name}
                                                className="company-logo"
                                            />
                                        ) : (
                                            <span className="company-name">{company.name}</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                    
                    <div className="trailer-section">
                        {trailer && (
                            <button 
                                className="trailer-button" 
                                onClick={handleTrailerToggle}
                            >
                                <span className="trailer-icon">▶</span>
                                {showTrailer ? "Fechar Trailer" : "Assistir Trailer"}
                            </button>
                        )}
                        
                        {showTrailer && trailer && (
                            <div className="trailer-container">
                                <iframe
                                    src={`https://www.youtube.com/embed/${trailer}`}
                                    title="Trailer do filme"
                                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                    allowFullScreen
                                ></iframe>
                            </div>
                        )}
                    </div>
                    
                    <div className="action-buttons">
                        <Link to="/" className="back-home-button">
                            ← Voltar para lista
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Movie;