import express from "express"
import "dotenv/config"
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from "./routes/auth.routes.js"
import watchlistRout from "./routes/watchlist.routes.js"

const app = express();
const PORT =  process.env.PORT || 3001;

app.use(
    cors({// надсилаємо запити з фронту за адресою на бек 
        origin: "http://localhost:3002",
        credentials: true,
    })
);

app.use(express.json());
app.use(cookieParser());// читання кукіс для беку

app.use("/api/auth", authRoutes);
app.use("/api/watchlist", watchlistRout);

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
})