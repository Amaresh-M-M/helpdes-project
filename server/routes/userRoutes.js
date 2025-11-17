const express = require("express");
const router = express.Router();

const {
  getAllUsers,
  getAllAgents,
  createAgent,
  deactivateUser,
  activateUser,
} = require("../controllers/userController.js");

const { protect, authorize } = require("../middleware/authMiddleware.js");

router.use(protect);
router.use(authorize("admin"));

router.get("/", getAllUsers);
router.get("/agents", getAllAgents);
router.post("/agent", createAgent);
router.patch("/:id/deactivate", deactivateUser);
router.patch("/:id/activate", activateUser);

module.exports = router;
