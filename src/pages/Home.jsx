import MovieCard from "../components/MovieCard";
function Home() {
    const movies = [
        { id: 1, title: "The Matrix", release_date: "1999"},
        { id: 2, title: "Avatar", release_date: "2009"},
        { id: 3, title: "Titanic", release_date: "1997"},
    ];

    const handleSearch = () => {};
    return (  

        <div className="home">
            <form onSubmit={handleSearch} className="search-form">
                <input 
                type="text" 
                placeholder="Search movies..." 
                />  
            </form>
            
            <div className="movie-grid">
            {movies.map((movie) => (
                <MovieCard movie={movie} key={movie.id} />
        ))} 
            </div>
        </div>
    );
}
export default Home;