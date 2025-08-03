import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [input, setInput] = useState({
    id: 0,
    name: null,
    salaryMin: 0,
    salaryMax: 0,
    designation: null,
    departement: null
  });
  const data = [
    {
      id: 1,
      name: "Charu",
      salary: 10000000000000000,
      designation: 'Software Engineer',
      departement: 'Tech'
    },
    {
      id: 2,
      name: 'Priyanshi',
      salary: 100000000,
      designation: 'Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Jai',
      salary: 1000000000,
      designation: 'Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Sahib',
      salary: 1000000000,
      designation: 'Software Engineer 1',
      departement: 'Marketing'
    },
    {
      id: 1,
      name: 'Shivansh',
      salary: 100000000000,
      designation: 'Software Engineer 1',
      departement: 'Sales'
    },
    {
      id: 1,
      name: 'Eshaan',
      salary: 1000000000000,
      designation: 'Analyst',
      departement: 'Banking'
    },
    {
      id: 1,
      name: 'Namita',
      salary: 10000000000000,
      designation: 'Senior Product Manager',
      departement: 'Product'
    },
    {
      id: 1,
      name: 'Garima',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Prasann',
      salary: 10000000,
      designation: 'Senior Software Engineering Manager',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Shreyansh',
      salary: 10000000,
      designation: 'Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Satvik',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Ram',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Architect'
    },
  ];
  const [employee, setEmployee] = useState([
    {
      id: 1,
      name: "Charu",
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 2,
      name: 'Priyanshi',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Jai',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Sahib',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Shivansh',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Eshaan',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Namita',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Garima',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Prasann',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Shreyansh',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Satvik',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
    {
      id: 1,
      name: 'Ram',
      salary: 10000000,
      designation: 'Senior Software Engineer',
      departement: 'Tech'
    },
  ]);
  function handleSubmit() {
    console.log(input);
    let expression = 1;
    let employeeToSend;
    let a = 0;

    employeeToSend = data.filter(obj => 
    {
       if(input.name && input.name!= "" && obj.name != input.name)
        return false;
      if (input.id  && input.id != obj.id)
        return false;
      if (input.salaryMax && input.salaryMax < obj.salary)
        return false;
      if (input.salaryMin && input.salaryMin > obj.salary)
        return false;
      if (input.designation && input.designation!= "" &&  input.designation != obj.designation)
        return false;
      if (input.departement && input.departement!= "" && input.departement != obj.departement)
        return false;
      return true;
  })
      setEmployee(employeeToSend);
  }

  return (
    <>
    <div className="filters-row">
      <div className= "input-row">
        <label htmlFor= "name">ID</label>
        <input className= 'styled-input' type="number" name="id" onChange={(e) => setInput({ ...input, [e.target.name]: Number(e.target.value)})}></input> 
      </div>
      <div className= "input-row">
        <label htmlFor= "name">Name</label>
        <input className= 'styled-input' type="text" name="name" onChange={(e) => setInput({ ...input, [e.target.name]: Number(e.target.value)})}></input> 
      </div>
      <div className= "input-row">
        <label htmlFor= "name">Salary Min</label>
        <input className= 'styled-input' type="text" name="salaryMin" onChange={(e) => setInput({ ...input, [e.target.name]: Number(e.target.value)})}></input> 
      </div>
      <div className= "input-row">
        <label htmlFor= "name">Salary Max</label>
        <input className= 'styled-input' type="text" name="salaryMax" onChange={(e) => setInput({ ...input, [e.target.name]: Number(e.target.value)})}></input> 
      </div>
      <div className= "input-row">
        <label htmlFor= "name">Designation</label>
        <input className= 'styled-input' type="text" name="designation" onChange={(e) => setInput({ ...input, [e.target.name]: Number(e.target.value)})}></input> 
      </div>
      <div className= "input-row">
        <label htmlFor= "name">Departement</label>
        <input className= 'styled-input' type="text" name="departement" onChange={(e) => setInput({ ...input, [e.target.name]: Number(e.target.value)})}></input> 
      </div>
      </div>
      <button  className='styled-button'onClick={handleSubmit}> submit</button>


      <table border='1' className='user-table'>
        <thead>
          <tr>
            <td>ID</td>
            <td>Name</td>
            <td>Salary</td>
            <td>Designation</td>
            <td>Department</td>
          </tr>
        </thead>
        <tbody>
          {
            employee.map((val, idx) => (
              <tr key={idx}>
                <td>{val.id}</td>
                <td>{val.name}</td>
                <td>{val.salary}</td>
                <td>{val.designation}</td>
                <td>{val.departement}</td>
              </tr>
            )
            )
          }
        </tbody>
      </table>
    </>
  )
}

export default App
