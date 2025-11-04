import { Api_key } from "./Constant";

const trending = `trending/all/week?api_key=${Api_key}&language=en-US`
const actions = `discover/movie?api_key=${Api_key}&with_genres=28`
const comedy = `discover/movie?api_key=${Api_key}&with_genres=35`
const documentaries = `discover/movie?api_key=${Api_key}&with_genres=99`

export {
    trending,actions,comedy,documentaries
}