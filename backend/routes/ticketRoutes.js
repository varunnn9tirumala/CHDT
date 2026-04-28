import express from 'express';
import {
  getTickets,
  getTicket,
  createTicket,
  updateTicket,
  addTicketUpdate,
} from '../controllers/ticketController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';

const router = express.Router();

router.route('/')
  .get(protect, getTickets)
  .post(protect, createTicket);

router.route('/:id')
  .get(protect, getTicket)
  .put(protect, authorize('admin'), updateTicket);

router.route('/:id/updates')
  .post(protect, addTicketUpdate);

export default router;
