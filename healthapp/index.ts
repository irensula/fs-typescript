import express from 'express';
import { calculateBmi } from './bmiCalculator.ts';
import { isNotNumber } from "./utils.ts";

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

const PORT = 3003;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});