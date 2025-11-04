import React, { createContext, useContext, useEffect, useState } from 'react'

const Context = createContext();
export const WishlistContext = () => useContext(Context);

const WishlistProvider = ({ children }) => {
    const [Wishlist, setWishlist] = useState(() => {
        const stored = localStorage.getItem("wishlist");
        return stored ? JSON.parse(stored) : [];
    });

    useEffect(() => {
        localStorage.setItem("wishlist", JSON.stringify(Wishlist));
    }, [Wishlist]);

    return (
        <Context.Provider value={{ Wishlist, setWishlist }} >
            {children}
        </Context.Provider>
    )
}

export default WishlistProvider
