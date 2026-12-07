import { z } from "zod";

export const addWatchlistSchema = z.object({
    tmdbId: z.number().int().min(1),
});

export const deleteWatchlistSchema = z.object({
    tmdbId: z.coerce.number().int().min(1),
});