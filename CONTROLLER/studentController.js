const listStudent = require("../MODEL/studentModel");
const getAllStudent = (req, res) => {
  return res.status(200).json({
    status: 200,
    message: "student get successfully",
    data: listStudent,
  });
};
//2.createstudent() => post(status : 201) createstudent
const createStudent = (req, res) => {
  const { studentname, gender, age, subject, payment } = req.body;
  const newStudent = {
    studentid: listStudent.length + 1,
    studentname: studentname.trim(),
    gender: gender,
    age: age,
    subject: subject,
    payment: payment,
  };
  listStudent.push(newStudent);
  return res.status(201).json({
    status: 201,
    message: "student create successfully",
    data: newStudent,
  });
};
// 3 create getstudentById()=>(status :400,404,200)
const getStudentById = (req, res) => {
  const id = Number(req.params.id);
  // A . set status code : 400 => bad request
  if (!Number.isInteger(id) || id < 0) {
    return res.status(400).json({
      status: 400,
      message: "studentId must be Integer ",
    });
  }
  const findStudent = listStudent.find((s) => s.studenid === id);
  // B . set status code : 404 => Not Found
  if (!findStudent) {
    return res.status(404).json({
      status: 404,
      message: "studentId not found,check again !",
    });
  }
  // C . set status code : 200 => Get Id success
  return res.status(200).json({
    status: 200,
    message: "student get by id successfully",
    data: findStudent,
  });
};
module.exports = {
  getAllStudent,
  createStudent,
  getStudentById,
};
