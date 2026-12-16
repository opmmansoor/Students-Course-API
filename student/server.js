
// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";

// import connectDB from "./config/db.js";
// import studentRoutes from "./routes/studentRoutes.js";

// dotenv.config();

// const app = express();

// // Middleware
// app.use(cors());
// app.use(express.json());

// // Home route
// app.get("/", (req, res) => {
//   res.json({
//     message: "Student Management API is running",
//   });
// });

// // Student routes
// app.use("/api/students", studentRoutes);

// // Start server
// const PORT = process.env.PORT || 8000;

// const startServer = async () => {
//   try {
//     await connectDB();

//     app.listen(PORT, () => {
//       console.log(`Server running on http://localhost:${PORT}`);
//     });
//   } catch (error) {
//     console.error("Server startup failed:", error.message);
//     process.exit(1);
//   }
// };

// startServer();



import express from "express";
import connectDB from "./config/db.js";

const app = express();

const PORT = 7000;

app.use(express.json());

app.get("/",(req,res)=> {
  res.status(200).json({
    success: true,
    message: "Student Course Enrollment API is running",
  })
})


const startServer=async ()=>{
  await connectDB()

  app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}, http://localhost:${PORT}`);
  
})
}

startServer()