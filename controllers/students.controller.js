const students = require('../src/data/students');

function getStudents(req,res){
  res.json(students);
}

function getStudentById(req,res){
  const id = Number(req.params.id);
  const student = students.find(s=>s.id===id);

  if(!student){
    return res.status(404).json({message: 'Student not found'});
  }
  res.json(student);
}

function renderStudentsPage(req,res){
  res.render('students',{students});
}

function searchStudents(req,res){
  const queryName = req.query.name;
  if(!queryName){
    return res.status(400).json({message: "Please provider a name to search"});
  }
  const results = students.filter(s => 
    s.name.toLowerCase().includes(queryName.toLowerCase())
  );
  res.json(results);
}

module.exports = {
  getStudents,
  getStudentById,
  renderStudentsPage,
  searchStudents,
};