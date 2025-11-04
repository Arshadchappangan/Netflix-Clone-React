import React, { useEffect } from 'react'
import Navbar from '../Components/Navbar/Navbar'
import { WishlistContext } from '../Components/Context/Wishlist'
import Card from '../Components/Card/Card';

const Wishlist = () => {
    const { Wishlist } = WishlistContext();

    return (
        <div>
            <Navbar />
            <div className="mx-12 mt-20">
                <h2 className="text-2xl font-bold mb-4 px-12 text-white">My List</h2>
                <div id='card-row' className="px-12">
                    <div className="flex flex-wrap gap-2 pb-4">
                        {Wishlist && Wishlist.length > 0 ? (
                            Wishlist.map((movie) => (
                                <Card key={movie.id} movie={movie} removeIcon/> 
                            ))
                        ) : (
                            <p>No items in wishlist.</p> 
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Wishlist
