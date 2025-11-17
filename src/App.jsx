import React from 'react';
import {useState, useEffect  } from 'react';
import MovieCard from './MovieCard';
import './App.css';
import SearchIcon from './search.svg'

//  92a18fef

// const API_URL = 'http://www.omdbapi.com/?i=tt3896198&apikey=92a18fef';
const API_URL = 'http://www.omdbapi.com/?apikey=92a18fef';


const movie1 ={
    "Title": "Italian Spiderman",
    "Year": "2007",
    "imdbID": "tt2705436",
    "Type": "movie",
    "Poster": "https://m.media-amazon.com/images/M/MV5BYWNiMmNlNmQtZTI2MS00MzAxLTgxM2QtNDY3ZGQxNDMwZDgzXkEyXkFqcGc@._V1_SX300.jpg"
}

 
const App = () => {
  const [movies, setMovies] = useState([]);
  const [searchTerm, setSearchTerm] = useState([]);

  // const searchMovies = async(title) =>{
  //   const response = await fetch(`${API_URL}&s=${title}`);
  //   const data = await response.json();

  //   // setMovies(data.Search);

  //    // Safe check
  //   if (data.Search) {
  //     setMovies(data.Search);
  //   } else {
  //     setMovies([]); 
  //   }

    
  // }

  const searchMovies = async (title) => {
  let allResults = [];

  // Load pages 1 to 6 (10 movies each → 60 total)
  for (let page = 1; page <= 6; page++) {
    const response = await fetch(`${API_URL}&s=${title}&page=${page}`);
    const data = await response.json();

    if (data.Search) {
      allResults = [...allResults, ...data.Search];
    }
  }

  setMovies(allResults);
};


  // useEffect(()=>{
  //   searchMovies('X-men');
  // }, []);

  useEffect(() => {
  const terms = ["man", "love", "star", "war", "life"];
  const random = terms[Math.floor(Math.random() * terms.length)];
  searchMovies(random);
}, []);





  return(
    <div className='app'>
      <h1>MovieLand</h1>

    <div className='search'>
      <input type="text" placeholder='Search for movies'
       value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)} 
      />
      
      <img src={SearchIcon} alt="search" onClick={() =>searchMovies(searchTerm)}/>
    </div>

    {
        movies?.length > 0 ?
       (
            <div className="container">
              {/* <MovieCard movie1={movie1}/> */}
              {movies.map((movie)=>(
              <MovieCard movie={movie}/> 
              ))}
            </div>
        ) 
        :

      (
        <div className='empty'>
          <h2>No movies found</h2>
        </div>
      )
    }
 
    

    </div>
  );
};

export default App;
 