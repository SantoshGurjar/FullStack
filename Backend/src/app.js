import express from 'express';

const app = express();

app.use(express.json());


// Route import
import userRoutes from './routes/user.route.js';
import postRoutes from './routes/post.route.js';


// Route Declaration
app.use("/api/v1/users", userRoutes);
app.use("/api/v1/posts", postRoutes);


// Example Route: http://localhost:4000/api/v1/users/register


export default app;