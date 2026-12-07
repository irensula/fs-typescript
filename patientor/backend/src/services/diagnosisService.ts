import diagnosisData from '../../data/diagnosisData.ts';

import type { Diagnosis } from '../types.ts';

const diagnoses: Diagnosis[] = diagnosisData as Diagnosis[];

const getDiagnosis = () => {
  return diagnoses;
};

export default { getDiagnosis };