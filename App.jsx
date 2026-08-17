import React from "react";
import { students } from "./data";


function App(){
  const getFinalStatus=(marks,attendance)=>{
    if (marks<=50){
      return "Fail";
    }else if(attendance>60){
      return "Pass";
    }else{
      return "Attendence Shortage";
    }
  };
  return (
    <table border="1" cellPadding="8" cellSpacing="0">
      <thead>
        <tr>
          <th>Name</th>z
          <th>Course</th>
          <th>Marks</th>
          <th>Attendance</th>
          <th>Final Status</th>
        </tr>
      </thead>
      <tbody>
        {students.map((student) => (
          <tr key={student.id}>
            <td>{student.name}</td>
            <td>{student.course}</td>
            <td>{student.marks}</td>
            <td>{student.attendance}%</td>
            <td>{getFinalStatus(student.marks, student.attendance)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default App;
