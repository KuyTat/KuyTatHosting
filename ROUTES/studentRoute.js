const express = require("express");
const router = express.Router();

const {
  getAllStudent,
  createStudent,
  getStudentById,
} = require("../CONTROLLER/studentController");
// 1 using method get = status 200
router.get("/", getAllStudent);
// 2 using method post = status 201
router.post("/", createStudent);
// 3.get by id
router.get("/:id", getStudentById);
module.exports = router;
