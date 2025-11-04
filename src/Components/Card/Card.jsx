import { Heart, Trash2 } from 'lucide-react'
import { WishlistContext } from '../Context/Wishlist'
import { useNavigate } from 'react-router-dom';
import { baseImgUrl } from '../../Constants/Constant'

const Card = ({ movie , removeIcon}) => {

    const { Wishlist, setWishlist } = WishlistContext();
    const navigate = useNavigate();

    const handleMovie = (movie) => {
        navigate(`/movie/${movie.id}`, { state: { movie } })
    }

    const toggleWishlist = (movie) => {
        let updatedWishlist;
        if (isLiked(movie)) {
            updatedWishlist = Wishlist.filter((item) => item.id !== movie.id);
        } else {
            updatedWishlist = [...Wishlist, movie]
        }

        setWishlist(updatedWishlist);
        localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));
    };

    const isLiked = (movie) => Wishlist.some((item) => item.id === movie.id);

    return (
        <div
            onClick={() => handleMovie(movie)}
            key={movie.id}
            className="relative group flex-shrink-0 w-64 cursor-pointer transition-transform duration-300 hover:scale-105 hover:z-10"
        >
            <img

                src={`${baseImgUrl + movie.backdrop_path}`}
                alt={movie.name || movie.title}
                className="w-full h-44 object-cover rounded"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent rounded flex flex-col justify-end p-3">
                <p className="text-white text-sm font-semibold">{movie.name || movie.title}</p>
            </div>
            <button
                onClick={(e) => {
                    e.stopPropagation();
                    toggleWishlist(movie)
                }}
                className={`absolute top-2 right-2 p-2 rounded-full transition-all duration-200 ${isLiked(movie)
                    ? 'bg-white/90'
                    : 'bg-black/40 opacity-0 group-hover:opacity-100'
                    } hover:bg-white/90 backdrop-blur-sm`}
            >
                {
                    removeIcon ?
                        <Trash2 className='w-5 h-5'/>
                        :
                        <Heart
                            className={`w-5 h-5 transition-colors ${isLiked(movie) ? 'fill-red-600 text-red-600' : 'text-white'
                                }`}
                        />
                }

            </button>
        </div>
    );
}

export default Card
