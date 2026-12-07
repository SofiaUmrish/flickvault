import express from "express"
import "dotenv/config"
import authRoutes from "./routes/auth.routes.js"
import watchlistRout from "./routes/watchlist.routes.js"

const app = express();
const PORT =  process.env.PORT || 3001;

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRout);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})