import { isNotNumber } from "./utils.ts";

interface Result {
  "periodLength": number,
  "trainingDays": number,
  "success": boolean,
  "rating": number,
  "ratingDescription": string,
  "target": number,
  "average": number
}

interface ExercisesArguments {
    target: number;
    hours: number[];
}

function parseArguments(args: string[]): ExercisesArguments {
    const target = Number(args[0]);
    const hours = args.slice(1).map(Number);

    if (hours.some(isNotNumber) || isNotNumber(target)) {
        throw new Error('Provided values were not numbers!');
    }

    return { target, hours };
}

export function calculateExercises(target: number, hours: number[]): Result {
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
    };
}

function main() {
    try {
        const { target, hours } = parseArguments(process.argv.slice(2));
        console.log(calculateExercises(target, hours));
    } catch (error: unknown) {
        let errorMessage = "Something bad happened.";

        if (error instanceof Error) {
            errorMessage += " Error: " + error.message;
        }
        console.log(errorMessage);
    }
}

main();