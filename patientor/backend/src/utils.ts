// import { Gender } from './types.ts';
// import type { NewPatient } from './types.ts';

// const parseNewPatient = (object: unknown): NewPatient => {
//   if ( !object || typeof object !== 'object' ) {
//     throw new Error('Incorrect or missing data');
//   }

//   if ('name' in object && 'dateOfBirth' in object && 'ssn' in object && 'gender' in object && 'occupation' in object)  {
//     const newEntry: NewPatient = {
//       name: parseName(object.name),
//       dateOfBirth: parseDateOfBirth(object.dateOfBirth),
//       ssn: parseSsn(object.ssn),
//       gender: parseGender(object.gender),
//       occupation: parseOccupation(object.occupation)
//     };
//     return newEntry;
//   }
//   throw new Error('Incorrect data: some fields are missing');
// };

// const isString = (text: unknown): text is string => {
//   return typeof text === 'string' || text instanceof String;
// };
// // name
// const parseName = (name: unknown): string => {
//   if (!name || !isString(name)) {
//     throw new Error('Incorrect or missing name');
//   }
//   return name;
// };

// const isDate = (date: string): boolean => {
//   return !isNaN(Date.parse(date));
// };
// // dateOfBirth
// const parseDateOfBirth = (dateOfBirth: unknown): string => {
//   if (!dateOfBirth || !isString(dateOfBirth) || !isDate(dateOfBirth)) {
//       throw new Error('Incorrect or missing dateOfBirth: ' + dateOfBirth);
//   }
//   return dateOfBirth;
// };
// // ssn
// const parseSsn = (ssn: unknown): string => {
//   if (!ssn || !isString(ssn)) {
//     throw new Error('Incorrect or missing ssn');
//   }
//   return ssn;
// };
// // gender
// const isGender = (param: string): param is Gender => {
//   return (Object.values(Gender) as string[]).includes(param);
// };

// const parseGender = (gender: unknown): Gender => {
//   if (!gender || !isString(gender) || !isGender(gender)) {
//     throw new Error('Incorrect or missing gender: ' + gender);
//   }
//   return gender;
// };
// // occupation
// const parseOccupation = (occupation: unknown): string => {
//   if (!occupation || !isString(occupation)) {
//     throw new Error('Incorrect or missing occupation');
//   }
//   return occupation;
// };

// export default { parseNewPatient, parseName, parseDateOfBirth, parseSsn, parseGender, parseOccupation };