const express = require("express");
const auth = require("../middleware/auth");
const {
  createEnquiry,
  getUnclaimed,
  getMyLeads,
  claimEnquiry,
} = require("../controllers/enquiryController");

const router = express.Router();

router.post("/", createEnquiry); // no auth here, its a public form
router.get("/unclaimed", auth, getUnclaimed);
router.get("/claimed", auth, getMyLeads);
router.patch("/:id/claim", auth, claimEnquiry);

module.exports = router;
