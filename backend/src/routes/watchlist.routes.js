import { Router } from "express";
import { getWatchlist, postWatchlistItem, deleteWatchlistItem} from "../controllers/watchlist.controller.js";
import verifyToken from "../middleware/auth.middleware.js";

import validate from "../middleware/validate.js";
import { addWatchlistSchema, deleteWatchlistSchema } from "../schemas/watchlist.schema.js";


const watchlistRout = Router();

watchlistRout.get("/", verifyToken, getWatchlist);

watchlistRout.post("/", verifyToken,validate(addWatchlistSchema, "body"), postWatchlistItem);

watchlistRout.delete("/:tmdbId", verifyToken,validate(deleteWatchlistSchema, "params"), deleteWatchlistItem);


export default watchlistRout;
