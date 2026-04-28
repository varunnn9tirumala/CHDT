import mongoose from 'mongoose';

const ticketUpdateSchema = new mongoose.Schema(
  {
    ticketId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'Ticket',
    },
    comment: {
      type: String,
      required: [true, 'Please add a comment'],
    },
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      required: true,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

const TicketUpdate = mongoose.model('TicketUpdate', ticketUpdateSchema);

export default TicketUpdate;
