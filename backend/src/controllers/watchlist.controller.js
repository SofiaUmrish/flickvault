import {getWatchlistService, addWatchlistItem, removeWatchlistItem} from "../services/watchlist.service.js"

export const getWatchlist = async(req, res) => {

    try{
        const userId = req.user.userId;
        const watchlist = await getWatchlistService(userId);
        return res.status(200).json(watchlist);

    }catch(error){
        console.log(error)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}


export const postWatchlistItem = async(req, res) => {

    try{
        const userId = req.user.userId;
        const tmdbId = req.body.tmdbId;

        const watchlistItem = await addWatchlistItem(userId, tmdbId);
        return res.status(201).json(watchlistItem);

    }catch(error){
        
        if(error.code === "P2002"){
            return res.status(409).json({
                message: "Movie already in watchlist."
            })
        }

        console.log(error)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
}

export const deleteWatchlistItem = async(req, res) => {

    try{
        const userId = req.user.userId;
        const tmdbId = req.params.tmdbId;

        const watchlistItem = await removeWatchlistItem(userId, tmdbId);
        return res.status(200).json(watchlistItem);

    }catch(error){

        console.log(error)

        return res.status(500).json({
            message: "Internal server error"
        })
    }
}
