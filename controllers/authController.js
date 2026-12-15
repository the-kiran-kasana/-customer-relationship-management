const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Employee = require("../models/Employee");

const register = async (req, res) => {
  try {
    const { name, email, password } = req.body || {};

    if (!name || !email || !password) {
      return res.status(400).json({ message: "name, email and password are required" });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: "password should be at least 6 characters" });
    }

  
    const already = await Employee.findOne({ email: email.toLowerCase() });
    if (already) {
      return res.status(409).json({ message: "email already registered" });
    }

    const hash = await bcrypt.hash(password, 10);
    const emp = await Employee.create({ name, email, password: hash });

  
    res.status(201).json({
      message: "registered successfully",
      employee: { id: emp._id, name: emp.name, email: emp.email },
    });


  } 
  catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }

    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};









const login = async (req, res) => {
  try {
    const { email, password } = req.body || {};

    if (!email || !password) {
      return res.status(400).json({ message: "email and password are required" });
    }

    const emp = await Employee.findOne({ email: email.toLowerCase() });
    if (!emp) {
      return res.status(401).json({ message: "wrong email or password" });
    }

    const match = await bcrypt.compare(password, emp.password);
    if (!match) {
      return res.status(401).json({ message: "wrong email or password" });
    }

    const token = jwt.sign({ id: emp._id }, process.env.JWT_SECRET, { expiresIn: "1d" });
    res.json({ message: "login successful", token });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "something went wrong" });
  }
};






module.exports = { register, login };
