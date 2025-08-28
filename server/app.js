const express = require("express");
const connectDB = require("./config/db");
require("dotenv").config();
const helmet = require("helmet");
const cors = require("cors");
const morgan = require("morgan");
const errorHandler = require("./middleware/error");

// Database connect
connectDB();

const app = express();

// Middleware
app.use(express.json());

app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:3001"], // user + admin frontend
  credentials: true,
}));

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/user", require("./routes/userRoutes"));
app.use("/api/restaurants", require("./routes/restaurantRoutes"));
app.use("/api/menu", require("./routes/menuRoutes"));
app.use("/api/cart", require("./routes/cartRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));
app.use("/api/delivery-boys", require("./routes/deliveryBoyRoutes"));
app.use("/api/reviews", require("./routes/reviewRoutes"));



app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(morgan("dev"));
app.disable("x-powered-by");

// ADMIN
app.use("/api/admin/auth", require("./routes/adminAuthRoutes"));
app.use("/api/admin/restaurants", require("./routes/adminRestaurantRoutes"));
app.use("/api/admin/menu", require("./routes/adminMenuRoutes"));
app.use("/api/admin/orders", require("./routes/adminOrderRoutes"));
app.use("/api/admin/users", require("./routes/adminUserRoutes"));
app.use("/api/admin/delivery-boys", require("./routes/adminDeliveryBoyRoutes"));
app.use("/api/admin/analytics", require("./routes/adminAnalyticsRoutes"));
app.use("/api/admin/reviews", require("./routes/adminReviewRoutes"));



// Default error
app.use((req, res) => res.status(404).json({ message: "Route not found" }));

// Server run yahi hoga
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});


app.use(errorHandler);
