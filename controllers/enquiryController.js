const mongoose = require("mongoose");
const Enquiry = require("../models/Enquiry");




const createEnquiry = async (req, res) => {
  try {
    const { name, email, phone, courseInterest } = req.body || {};
    const enquiry = await Enquiry.create({ name, email, phone, courseInterest });
    res.status(201).json({ message: "enquiry submitted", enquiry });
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};




const getUnclaimed = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ claimedBy: null }).sort({ createdAt: -1 });
    res.json({ enquiries });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};



const getMyLeads = async (req, res) => {
  try {
    const enquiries = await Enquiry.find({ claimedBy: req.employeeId }).sort({ createdAt: -1 });
    res.json({ enquiries });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};



const claimEnquiry = async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: "invalid enquiry id" });
    }

    const enquiry = await Enquiry.findOneAndUpdate(
      { _id: id, claimedBy: null },
      { claimedBy: req.employeeId },
      { returnDocument: "after" }
    );

    if (!enquiry) {
      const found = await Enquiry.findById(id);
      if (!found) {
        return res.status(404).json({ message: "enquiry not found" });
      }
      return res.status(409).json({ message: "already claimed" });
    }

    res.json({ message: "enquiry claimed", enquiry });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};




module.exports = { createEnquiry, getUnclaimed, getMyLeads, claimEnquiry };
