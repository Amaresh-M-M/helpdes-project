const express = require("express");
const router = express.Router();

const {
  createTicket,
  getAllTickets,
  getMyTickets,
  getTicket,
  updateTicketStatus,
  assignTicket,
} = require("../controllers/ticketController.js");

const { protect, authorize } = require("../middleware/authMiddleware.js");

router.use(protect);

router.post("/", authorize("customer"), createTicket);
router.get("/", authorize("admin"), getAllTickets);
router.get("/my", authorize("customer", "agent"), getMyTickets);
router.get("/:id", getTicket);
router.patch("/:id/status", authorize("agent"), updateTicketStatus);
router.patch("/:id/assign", authorize("admin"), assignTicket);

module.exports = router;
