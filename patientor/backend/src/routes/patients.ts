import express, { type Response } from 'express';
import patientsService from '../services/patientsService.ts';
import type { NonSensitivePatientsData } from '../types.ts';
import patientParser from '../utils.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatientsData[]>) => {
  res.send(patientsService.getNonSensitivePatentsData());
});

router.post('/', (req, res) => {
  try {
    const newPatient = patientParser.parseNewPatient(req.body);
    const addedPatient = patientsService.addPatient(newPatient);
    res.json(addedPatient);

  } catch (error: unknown) {
    let errorMessage = 'Something went wrong.';
    if (error instanceof Error) {
      errorMessage += ' Error: ' + error.message;
    }
    res.status(400).send(errorMessage);
  }
})

export default router;