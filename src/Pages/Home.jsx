import React from 'react'
import Navbar from '../Components/Navbar/Navbar'
import Banner from '../Components/Banner/Banner'
import CardRow from '../Components/CardRow/CardRow'
import Footer from '../Components/Footer/Footer'
import { actions, comedy, documentaries, trending } from '../Constants/urls'

const Home = () => {
    return (
        <div>
            <Navbar />
            <Banner />
            <CardRow url={trending} title='Trending Movies' />
            <CardRow url={actions} title='Action Movies' />
            <CardRow url={comedy} title='Comedy Movies' />
            <CardRow url={documentaries} title='Documentaries' />
            <Footer />
        </div>
    )
}

export default Home
