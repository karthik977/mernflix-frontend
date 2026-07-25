import {Link} from 'react-router-dom'
import './index.css' 

const MovieItem = ({ movies, isSlider }) => {
  const { id, title, description, image } = movies

  const Wrapper = isSlider ? 'div' : 'li'

  return (
    <Wrapper className={`movie-card`}>
      <Link to={`/movies/${id}`}>
        <img src={image} alt={title} className="movie-poster" />
        <h3>{title}</h3>
        <p>{description}</p>
      </Link>
    </Wrapper>
  )
}

export default MovieItem