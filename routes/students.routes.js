const express = require('express');
const router = express.Router();

const {
  getStudents,
  getStudentById,
  renderStudentsPage,
  searchStudents,
} = require('../controllers/students.controller');

router.get('/view',renderStudentsPage);
router.get('/search',searchStudents);
router.get('/',getStudents);
router.get('/:id', getStudentById);

module.exports = router;