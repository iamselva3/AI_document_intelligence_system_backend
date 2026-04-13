import express from 'express';
import cors from 'cors';
import documentRoutes from './routes/documentRoutes.js';
import errorMiddleware from './middleware/errorMiddleware.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/documents', documentRoutes);
app.use(errorMiddleware);

export default app;
