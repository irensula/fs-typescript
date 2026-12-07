import patientsData from '../../data/patients.ts';

import type { NonSensitivePatientsData, Patient } from '../types.ts';

const patients: Patient[] = patientsData as Patient[];

const getNonSensitivePatentsData = (): NonSensitivePatientsData[] => {
  return patients.map(({ id, name, dateOfBirth, gender, occupation }) => ({
    id, name, dateOfBirth, gender, occupation
  }));
};

export default {getNonSensitivePatentsData};