import { useState, useEffect } from 'react'
import Cookies from 'js-cookie'
import { Redirect } from 'react-router-dom'
import Navbar from '../Navbar'
import MovieItem from '../MovieItem'
import Slider from "react-slick"

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

import './index.css'

const Dashboard = () => {
  const [movieDetails, setMovieDetails] = useState([])

  const jwtToken = Cookies.get("jwt_token")

  const getMovies = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/movies")
      const data = await response.json()

      const parsedData = data.map(moviee => ({
        title: moviee.title,
        description: moviee.description,
        image: moviee.image, 
        id: moviee._id
      }))

      setMovieDetails(parsedData)
    } catch (error) {
      console.error("Error fetching movies:", error)
    }
  }

  useEffect(() => {
    getMovies()
  }, [])

  if (!jwtToken) {
    return <Redirect to="/login" />
  }


//  const settings = {
//   dots: false,
//   infinite: true,
//   speed: 500,
//   slidesToShow: 3,
//   slidesToScroll: 1,
//   autoplay: true,        
//   autoplaySpeed: 2000,
//}
  const settings = {
  dots: false,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 480,
      settings: {
        slidesToShow: 1,
      },
    },
  ],
}

  return (
    <div className="dash-dash-container">
      <Navbar />

      <div className="dash-containerr">

       
        <p className="para">Popular</p>
     <Slider {...settings} className="slider-to-show">
      {movieDetails.map(movie => (
        <div key={movie.id}>
          <MovieItem movies={movie} isSlider={true} />
        </div>
      ))}
    </Slider>

       
        <p className="para">All Movies</p>
        <ul className="movies-container">
          {movieDetails.map(movie => (
            <MovieItem movies={movie} key={movie.id} />
          ))}
        </ul>

      </div>
    </div>
  )
}

export default Dashboard