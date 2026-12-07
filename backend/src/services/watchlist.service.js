import prisma from "../lib/prisma.js";

export const getWatchlistService = async (userId) => {
    
    const userWatchlist = await prisma.watchlistItem.findMany({
        where:{
            userId,
        },
    })
    return userWatchlist
}

export const addWatchlistItem = async (userId, tmdbId) => {
    
    const watchlistItem = await prisma.watchlistItem.create({
        data:{
            userId,
            tmdbId,
        },

        select:{
            id: true,
            userId: true,
            tmdbId: true,
            createdAt: true,
        }

    })

    return watchlistItem
}

export const removeWatchlistItem = async (userId, tmdbId) => {
    
    const deletingResult = await prisma.watchlistItem.deleteMany({
        where:{
            userId,
            tmdbId,
        },
    })
    
    return deletingResult
}