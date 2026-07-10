import express from 'express';
import projectRoutes from './routes/project.routes';

const app = express();

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Welcome to atlas Api');
});

app.use('/projects', projectRoutes);

export default app;
