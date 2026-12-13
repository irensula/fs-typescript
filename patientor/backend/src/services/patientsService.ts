import patientsData from '../../data/patients.ts';
import { v1 as uuid } from 'uuid';

import type { NonSensitivePatientsData, Patient, NewPatient } from '../types.ts';

const patients: Patient[] = patientsData as Patient[];

const getNonSensitivePatentsData = (): NonSensitivePatientsData[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id, name, dateOfBirth, gender, occupation
  }));
};

const addPatient = ( entry: NewPatient ): Patient => {
  const newPatient = {
    id: uuid(),
    ...entry  
  };

  patients.push(newPatient);
  return newPatient;
};

export default {getNonSensitivePatentsData, addPatient};