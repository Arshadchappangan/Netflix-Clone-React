import { useContext, useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import axios from "../../axios";
import { Api_key } from "../../Constants/Constant";
import { WishlistContext } from "../Context/Wishlist";

const Player = () => {
  const { Wishlist, setWishlist } = WishlistContext();
  const { id } = useParams();
  const location = useLocation();
  const { movie } = location.state || {};
  const [VideoKey, setVideoKey] = useState("");

  const navigate = useNavigate();

  const opts = {
    height: "450",
    width: "100%",
    playerVars: { autoplay: 0 },
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `/movie/${id}/videos?language=en-US&api_key=${Api_key}`
        );
        const key = res.data?.results?.[0]?.key;
        console.log('key', key)
        setVideoKey(key || '');
      } catch (error) {
        console.error("Error fetching video:", error);
      }
    };
    fetchData();
  }, [id]);

  const isLiked = (movie) => Wishlist.some((item) => item.id === movie.id);

  const addToWishlist = (movie) => {
    if (!isLiked(movie)) {
      let updatedWishlist = [...Wishlist, movie]
      setWishlist(updatedWishlist);
      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    }
  };

  return (
    <div className="bg-[#111] text-white font-['Helvetica_Neue',sans-serif] relative min-h-screen overflow-x-hidden mt-12">
      {/* Back Button */}
      <button
        className="absolute top-5 left-5 z-10 bg-[rgba(0,0,0,0.6)] border border-gray-400 px-4 py-2 text-white rounded cursor-pointer text-sm"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      {/* Video Section */}
      <div className="w-11/12 bg-black mx-auto mt-20 ">
        {VideoKey ? (
          <iframe
            width="100%"
            height="650"
            src={`https://www.youtube.com/embed/${VideoKey}?autoplay=1`}
            title="YouTube video player"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        ) : (
          <p className="text-center text-gray-400 py-10">Trailer not available for this title.</p>
        )}
      </div>


      {/* Backdrop + Details */}
      <div className="px-8 py-8 flex justify-center">
        <div className="w-full text-left">
          {/* Header */}
          <div className="flex justify-between items-center flex-wrap mb-4">
            <h1 className="text-[2.2rem] font-bold text-white break-words">
              {movie?.original_title || movie?.name}
            </h1>

            <button
              className={`${isLiked(movie)
                ? "bg-[#444] cursor-default"
                : "bg-[#e50914] cursor-pointer"
                } text-white font-bold px-5 py-2.5 rounded text-base whitespace-nowrap`}
              onClick={() => addToWishlist(movie)}
              disabled={Wishlist.includes(id)}
            >
              {isLiked(movie) ? "Added to Wishlist" : "Add to Wishlist"}
            </button>
          </div>

          {/* Rating */}
          <p className="mt-6 text-gray-400 text-lg">⭐ {movie?.vote_average}</p>

          {/* Overview */}
          <p className="mt-4 leading-relaxed text-[1.05rem] text-gray-300">
            {movie?.overview}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Player;
