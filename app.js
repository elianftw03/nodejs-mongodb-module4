const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");
const connectDB = require("./config/db");
const errorHandler = require("./middleware/error");
const usersRouter = require("./routes/users");
const cardsRouter = require("./routes/cards");

dotenv.config();

const app = express();

app.use(express.json());

app.use(morgan(":method :url :status :response-time ms :date[iso]"));

const allowedOrigins = (process.env.CORS_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: function (origin, cb) {
      if (!origin) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      const err = new Error("Not allowed by CORS");
      err.status = 403;
      return cb(err);
    },
  }),
);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/users", usersRouter);
app.use("/cards", cardsRouter);

app.use(errorHandler);

const PORT = process.env.PORT || 8181;

const mongoUri =
  process.env.NODE_ENV === "production"
    ? process.env.MONGO_ATLAS_URI
    : process.env.MONGO_LOCAL_URI;

connectDB(mongoUri).then(() => {
  app.listen(PORT, () => console.log(`Server running on ${PORT}`));
});
