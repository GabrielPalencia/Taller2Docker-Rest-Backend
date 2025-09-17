import express from 'express';
import dotenv from 'dotenv';
import { todoRouter } from './todos/todo.routes';

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use('/todos', todoRouter);

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});