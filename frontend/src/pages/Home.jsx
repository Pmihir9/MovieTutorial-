import MovieCard from "../components/MovieCard"
import {useState, useEffect} from "react"
import {searchMovies,getPopularMovies} from "../services/api"
import "../css/Home.css"

function Home() {
    const [searchQuery, setSearchQuery] = useState("");

    const [movies, setMovies] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        const loadPopularMovies = async () => {
            try{const popularMovies = await getPopularMovies();
            setMovies(popularMovies);}
            catch (error) {
                console.log(error)
                setError("Failed to fetch popular movies. Please try again later.");
            }
            finally{
                setLoading(false);
            }
        };
        loadPopularMovies();
    },[])
    


    // const movies = [
    //     {id:1,title:"John Wick",release_date:"2014",url:"https://upload.wikimedia.org/wikipedia/en/9/98/John_Wick_TeaserPoster.jpg"},
    //     {id:2,title:"The Dark Knight",release_date:"2008",url:"https://upload.wikimedia.org/wikipedia/en/8/8a/Dark_Knight.jpg"},
    //     {id:3,title:"Inception",release_date:"2010",url:"https://upload.wikimedia.org/wikipedia/en/7/7f/Inception_ver3.jpg"},
    //     {id:4,title:"Interstellar",release_date:"2014",url:"https://upload.wikimedia.org/wikipedia/en/b/bc/Interstellar_film_poster.jpg"}, 

    // ];
    const handleSearch = async (e) => {
        e.preventDefault()
        if(!searchQuery.trim()) return 
        if (loading) return
        setLoading(true)
        try{
            const searchResults = await searchMovies(searchQuery)
            setMovies(searchResults)
            setError(null)
        }catch (err){
            console.log(err)
            setError("Failed to search movies. Please try again later.");
        }finally{
            setLoading(false)
        }
        setSearchQuery("")
    };
    return( 
    <div className = "home"> 
    <form onSubmit ={handleSearch} className = "search-form">
        <input type = "text" 
        placeholder = "Search for a movie..."
        className = "search-input"
        value ={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        />
        
        <button type = "Submit" className = "search-button">
            Search
        </button>

    </form>
    {error && <div className = "error message">{error}</div>}
    {loading ? (<div className = "loading">Loading...</div>):(
     
      <div className ="movies-grid">
        {movies.map (movie => (
            
                <MovieCard key={movie.id} movie={movie} key = {movie.id} />
            )
        )}
        </div>
    )}
    </div>
    )
}
export default Home