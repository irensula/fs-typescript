import express, { type Request } from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { isNotNumber } from "./utils.ts";
import { calculator, type Operation } from './calculator.ts';
import { calculateExercises } from './exerciseCalculator.ts';

const app = express();
app.use(express.json());

app.get('/ping', (req, res) => {
  res.send('pong');
});

app.get('/hello', (req, res) => {
  res.send('Hello Full Stack!');
});

app.get('/bmi', (req, res) => {
  const { height, weight } = req.query;

  if (isNotNumber(height) || isNotNumber(weight)) {
      res.status(400).json({ error: "malformatted parameters"});
      return;
  }

  const heightNumber: number = Number(height);
  const weightNumber: number = Number(weight);

  const bmi= calculateBmi(heightNumber, weightNumber);

  res.json({ height: heightNumber, weight: weightNumber, bmi });

});
interface CalculatorBody {
  value1: number;
  value2: number;
  op: Operation;
}

app.post('/calculate', (req: Request<unknown, unknown, CalculatorBody>, res) => {
  
  const { value1, value2, op } = req.body;

   if ( !value1 || isNaN(Number(value1)) ) {    
     return res.status(400).send({ error: '...'});  
  }
  
  const operation = op;

  const result = calculator(Number(value1), Number(value2), operation);
  
  return res.send({ result });
});
interface ExercisesBody {
  daily_exercises: number[];
  target: number;
}
app.post('/exercises', (req: Request<unknown, unknown, ExercisesBody>, res) => {
  const { daily_exercises, target } = req.body;

  if (daily_exercises === undefined || target === undefined) {
      res.status(400).json({ error: "parameters missing"});
      return;
  }

  if (!Array.isArray(daily_exercises) || daily_exercises.some(isNotNumber) || isNotNumber(target)) {
      res.status(400).json({ error: "malformatted parameters"});
      return;
  }

  const targetNumber = Number(target);
  const exercises = daily_exercises.map(Number);

  const result = calculateExercises(targetNumber, exercises);
  
  res.json(result);
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});