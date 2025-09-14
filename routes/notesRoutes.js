import express from 'express';

import { getAllNotes, createNotes, updateNotes, deleteNotes } from '../controllers/notesController.js';

const router = express.Router();

export default router;

router.get('/', getAllNotes);

router.post('/', createNotes);

router.put('/:id', updateNotes);

router.delete('/:id', deleteNotes);