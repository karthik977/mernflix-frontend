import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ReactPlayer from "react-player";
import "./index.css";

const MovieDetails = () => {
  const { id } = useParams();
  const [movieDetails, setMovieDetails] = useState(null);

  useEffect(() => {
    const fetchMovie = async () => {
      const response = await fetch(
        `http://localhost:5000/api/movies/${id}`
      );
      const data = await response.json();
      setMovieDetails(data);
    };

    fetchMovie();
  }, [id]);

  if (!movieDetails) {
    return <p style={{ color: "white" }}>Loading...</p>;
  }

  console.log(movieDetails.trailer);
  const normalizeYouTubeUrl = (url) => {
  if (!url) return null;

  if (url.startsWith("https://")) return url;

  if (url.startsWith("www.")) return `https://${url}`;


  return `https://www.youtube.com/watch?v=${url}`;
}

const trailerUrl = normalizeYouTubeUrl(movieDetails.trailer);

  return (
    <div className="movies-details-container-1">
      {/* <ReactPlayer
        url="https://www.youtube.com/watch?v=kpGo2_d3oYE"
        controls
        width="100%"
        height="400px"
      /> */}

      <div className="iframe-center">
          <iframe
      width="800"
      height="400"
      src="https://www.youtube.com/embed/jOst7Trpj7o"
      title="YouTube video"
      allowFullScreen
    ></iframe>
    </div>



      <h1 className="title-movie">{movieDetails.title}</h1>
      <p className="para-movie">{movieDetails.description}</p>
      <hr />
      <p className="para-movie-dummy">
An unforgettable cinematic experience blending powerful storytelling,
stunning visuals, and emotionally charged performances. From high-stakes
conflicts to intimate human moments, this film explores courage,
sacrifice, and the price of ambition. A must-watch masterpiece that
redefines modern cinema.
</p>
    </div>
  );
};

export default MovieDetails;
