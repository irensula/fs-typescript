import express, { type Request, type Response } from 'express';
import patientsService from '../services/patientsService.ts';
import type { NewPatient, NonSensitivePatientsData, Patient } from '../types.ts';
import { newPatientParser, errorMiddleware } from '../middleware.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatientsData[]>) => {
  res.send(patientsService.getNonSensitivePatentsData());
});

router.post('/', newPatientParser, (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = patientsService.addPatient(req.body);
    res.json(addedPatient);
});

router.use(errorMiddleware);

export default router;