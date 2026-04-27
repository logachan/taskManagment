import express from 'express';
import http from 'http';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db';
import { initSocket } from './config/socket';
import taskRoutes from './routes/taskRoutes';

dotenv.config();

const app = express();
const server = http.createServer(app);

const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:3000';

// Connect to Database  for now
connectDB();


// Middlewares
app.use(cors());
app.use(express.json());

// Initialize Socket.io
initSocket(server, [CLIENT_ORIGIN, 'http://localhost:3000']);

// Routes
app.use('/api/tasks', taskRoutes);

// Error Handling Middleware
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
