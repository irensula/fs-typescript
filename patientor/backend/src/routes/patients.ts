import express, { type Response } from 'express';
import patientsService from '../services/patientsService.ts';
import type { NonSensitivePatientsData} from '../types.ts';

const router = express.Router();

router.get('/', (_req, res: Response<NonSensitivePatientsData[]>) => {
  res.send(patientsService.getNonSensitivePatentsData());
});

router.post('/', (_req, res) => {
  res.send('Saving a patient!');
});

export default router;