import { useEffect, useState } from 'react'
import axios from '../../axios'
import '../../App.css'
import Card from '../Card/Card'


const CardRow = ({ title, url }) => {

    const [movies, setMovies] = useState([])

    useEffect(() => {
        axios.get(url)
            .then((response) => {
                console.log(response.data)
                setMovies(response.data.results)
            })
    }, [])

    return (
        <div className="mb-12">
            <h2 className="text-2xl font-bold mb-4 px-12 text-white">{title}</h2>
            <div id='card-row' className="px-12 overflow-x-scroll">
                <div className="flex gap-2 pb-4">
                    {movies.map((item) => <Card movie={item}/>)}
                </div>
            </div>
        </div>
    )
}

export default CardRow
