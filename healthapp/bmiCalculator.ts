const calculateBmi = (h: number, w: number) => {
    
const bmi = w / ((h / 100) * (h / 100));

  if (bmi < 18.5) {
    return "Underweight range";
  } 
  else if (bmi >= 18.5 && bmi < 24.9 ) {
    return "Normal range";
  } else {
    return "Overweight range";
  }
}
  
console.log(calculateBmi(180, 74));