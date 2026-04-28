import Ticket from '../models/Ticket.js';
import TicketUpdate from '../models/TicketUpdate.js';

// @desc    Get all tickets
// @route   GET /api/tickets
// @access  Private
const getTickets = async (req, res, next) => {
  try {
    let tickets;
    // Admin gets all tickets, employee gets only their tickets
    if (req.user.role === 'admin') {
      tickets = await Ticket.find().populate('createdBy', 'name email').sort({ createdAt: -1 });
    } else {
      tickets = await Ticket.find({ createdBy: req.user._id }).sort({ createdAt: -1 });
    }
    res.status(200).json(tickets);
  } catch (error) {
    next(error);
  }
};

// @desc    Get single ticket
// @route   GET /api/tickets/:id
// @access  Private
const getTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('createdBy', 'name email')
      .populate('assignedTo', 'name email');

    if (!ticket) {
      res.status(404);
      throw new Error('Ticket not found');
    }

    if (req.user.role !== 'admin' && ticket.createdBy.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to view this ticket');
    }

    // Get updates for this ticket
    const updates = await TicketUpdate.find({ ticketId: req.params.id })
      .populate('updatedBy', 'name email role')
      .sort({ createdAt: 1 });

    res.status(200).json({ ticket, updates });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new ticket
// @route   POST /api/tickets
// @access  Private (Employee)
const createTicket = async (req, res, next) => {
  try {
    const { title, description, priority } = req.body;

    if (!title || !description) {
      res.status(400);
      throw new Error('Please add a title and description');
    }

    const ticket = await Ticket.create({
      title,
      description,
      priority: priority || 'medium',
      status: 'open',
      createdBy: req.user._id,
    });

    res.status(201).json(ticket);
  } catch (error) {
    next(error);
  }
};

// @desc    Update ticket status/assignee
// @route   PUT /api/tickets/:id
// @access  Private (Admin)
const updateTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      res.status(404);
      throw new Error('Ticket not found');
    }

    // Only admin can update ticket metadata (status, assignedTo, priority)
    if (req.user.role !== 'admin') {
      res.status(401);
      throw new Error('Not authorized to update ticket properties');
    }

    const updatedTicket = await Ticket.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('assignedTo', 'name email').populate('createdBy', 'name email');

    res.status(200).json(updatedTicket);
  } catch (error) {
    next(error);
  }
};

// @desc    Add comment/update to ticket
// @route   POST /api/tickets/:id/updates
// @access  Private
const addTicketUpdate = async (req, res, next) => {
  try {
    const { comment } = req.body;

    if (!comment) {
      res.status(400);
      throw new Error('Please add a comment');
    }

    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      res.status(404);
      throw new Error('Ticket not found');
    }

    if (req.user.role !== 'admin' && ticket.createdBy.toString() !== req.user._id.toString()) {
      res.status(401);
      throw new Error('Not authorized to comment on this ticket');
    }

    const update = await TicketUpdate.create({
      ticketId: req.params.id,
      comment,
      updatedBy: req.user._id,
    });

    const populatedUpdate = await TicketUpdate.findById(update._id).populate('updatedBy', 'name email role');

    res.status(201).json(populatedUpdate);
  } catch (error) {
    next(error);
  }
};

export { getTickets, getTicket, createTicket, updateTicket, addTicketUpdate };
