import "../css/Favorites.css"
import {useMovieContext} from "../services/context/MovieContext"
import MovieCard from "../components/MovieCard"
function Favorites() {
    const {favorites} = useMovieContext();

    if(favorites){
        
        return(
            <div className = "favorites">
            <h2>Your Favourties</h2>
        <div className ="movies-grid">
        {favorites.map (movie => (
            
                <MovieCard key={movie.id} movie={movie} key = {movie.id} />
            )
        )}
        </div>
        </div>);
    }
    return <div className = "favorites - empty">
        <h2>No Favorite Movies</h2>
        <p>Start Adding movies to your favorites and they will appear here.</p>
    </div>
}
export default Favorites
