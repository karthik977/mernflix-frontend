import {useState,useEffect} from 'react' 
import MovieItem from '../MovieItem'
import Navbar from '../Navbar'
import './index.css'
const NewMovies = () =>{
    const [newMoviesList,setNewMovies] = useState([]) 
    const getNewMovies = async () =>{
        const response = await fetch("http://localhost:5000/api/new-movies")
        const data = await response.json();
        const newMoviesList = data.map(newMoviee=>({
            title:newMoviee.title,
            description:newMoviee.description,
            image:newMoviee.imageUrl
        }))
        setNewMovies(newMoviesList)
    }
    useEffect(()=>{
        getNewMovies()
    },[])
    return (
        <div className="bg-new-movie">
        <Navbar />
        <div className="stream">
            <p className="stream-para">Will be Streming Soon...</p>
            </div>
        <ul className="new-movies-container">
            {newMoviesList.map(movie => (
            <MovieItem movies={movie} key={movie.id} />
          ))}
        </ul>
        </div>
    )

}

export default NewMovies