import { isNotNumber } from "./utils.ts";

export const calculateBmi = (h: number, w: number) => {
    const bmi = w / ((h / 100) * (h / 100));

      if (bmi < 18.5) {
        return "Underweight range";
      } 
      else if (bmi >= 18.5 && bmi < 24.9) {
        return "Normal range";
      } else {
        return "Overweight range";
      }
};

if (process.argv[1] === import.meta.filename) {
  const h = Number(process.argv[2]);
  const w = Number(process.argv[3]);

  if (isNotNumber(h) || isNotNumber(w)) {
      throw new Error('Provided values were not numbers!');
  }

  console.log(calculateBmi(h, w));
}