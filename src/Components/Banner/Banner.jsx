import { useEffect, useState } from 'react'
import axios from '../../axios'
import { baseImgUrl } from '../../Constants/Constant'
import netflixIcon from '../../assets/netflix-icon.png'
import { Play, Info } from 'lucide-react'
import { trending } from '../../Constants/urls'

const Banner = () => {
    const [movie,setMovie] = useState();
    useEffect (() => {
        axios.get(trending)
        .then((response) => {
            setMovie(response.data.results[0])
        })
    },[])

    return (
        <div className="relative h-screen" style={{ backgroundImage: `url("${baseImgUrl}${movie?.backdrop_path}")`}}>

            <div className="absolute inset-0 bg-gradient-to-r from-black via-black/25 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />

            <div className="relative z-10 flex place-items-end h-5/6 px-12">
                <div className="max-w-2xl">
                    <div className='flex items-center mb-8'>
                        <img className='h-12' src={netflixIcon} alt="" />
                        <p className=" space-x-2 text-white font-semibold">SERIES</p>
                    </div>

                    <h1 className="text-6xl font-bold mb-6 tracking-wid text-white">
                        {movie?.name || movie?.title}
                    </h1>

                    <p className="text-lg mb-8 text-gray-200 max-w-xl">
                        {movie?.overview}
                    </p>

                    <div className="flex space-x-4">
                        <button className="flex items-center space-x-2 bg-white text-black px-8 py-3 rounded hover:bg-gray-200 transition font-semibold">
                            <Play className="w-5 h-5 fill-current" />
                            <span>Play</span>
                        </button>
                        <button className="flex items-center space-x-2 bg-gray-600/70 text-white px-8 py-3 rounded hover:bg-gray-600 transition font-semibold">
                            <Info className="w-5 h-5" />
                            <span>More info</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Banner
