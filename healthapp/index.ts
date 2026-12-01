import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { isNotNumber } from "./utils.ts";
import { calculator, type Operation } from './calculator.ts';

const app = express();

app.get('/ping', (_req, res) => {
  res.send('pong');
});

app.get('/hello', (_req, res) => {
  res.send('Hello Full Stack');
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

app.post('/calculate', (req, res) => {
  // eslint-disable-next-line @typescript-eslint/no-unsafe-assignment 

  const { value1, value2, op } = req.body;

   if ( !value1 || isNaN(Number(value1)) ) {    
     return res.status(400).send({ error: '...'});  
  }
  
  const operation = op as Operation;

  // eslint-disable-next-line @typescript-eslint/no-unsafe-argument 
  const result = calculator(Number(value1), Number(value2), operation);
  
  return res.send({ result });
});

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});