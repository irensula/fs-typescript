interface Result {
  "periodLength": number,
  "trainingDays": number,
  "success": boolean,
  "rating": number,
  "ratingDescription": string,
  "target": number,
  "average": number
}

function calculateExercises(hours: number[], target: number): Result {
    const periodLength = hours.length;
    
    const trainingDays = hours.filter(day => day > 0).length;
    
    const total = hours.reduce((sum, day) => sum + day, 0);
    const average = total / periodLength;
    
    const success = average >= target;

    let rating: 1 | 2 | 3;
    let ratingDescription: string;
    
    if(average < target) {
        rating = 1;
        ratingDescription = "Not too bad but could be better!"; 
    } else if (average === target) {
        rating = 2;
        ratingDescription = "Good job!"; 
    } else {
        rating = 3;
        ratingDescription = "Excellent!"; 
    }

    return {
        "periodLength": periodLength,
        "trainingDays": trainingDays,
        "success": success,
        "rating": rating,
        "ratingDescription": ratingDescription,
        "target": target,
        "average": average
    }
}
 
console.log(calculateExercises( [3, 0, 2, 4.5, 0, 3, 1], 2 ));