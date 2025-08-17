import axios from 'axios';
import React, { useEffect, useState } from 'react';
import * as XLSX from "xlsx"; // Import the xlsx library


function EmployeeWork() {


  //to print the client list
  const handlePrint = () => {
    const printContent = document.getElementById("printableTable").innerHTML;
    const originalContent = document.body.innerHTML;

    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload(); // Refresh the page to restore the UI
  };

  //to export the client list to excel
  const exportToExcel = () => {
    const confirmExport = window.confirm("Do you want to export the employee work to Excel?");
    if (confirmExport) {
      const worksheet = XLSX.utils.json_to_sheet(work);
      const workbook = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(workbook, worksheet, "work");
      XLSX.writeFile(workbook, "Employee_Work.xlsx");
      alert("Exported successfully!");
    }
  };

  //to get the Employee Work from the WorkSchedules table
  const [work, setWork] = useState([]);
  useEffect(() => {
    axios.get(import.meta.env.VITE_BASEURL + "/workschedules")
      .then((res) => {
        setWork(res.data);
      })
  }, []);

  // to get employee data
  const [employee, setEmployee] = useState([]);
  useEffect(() => {
    axios.get(import.meta.env.VITE_BASEURL + "/users")
      .then((res) => {
        // console.log(res.data);
        setEmployee(res.data);
      })
  }, [])


  const handleReset = () => {
    document.getElementById("employee").selectedIndex = 0;
    document.getElementById("status").selectedIndex = 0;
    document.getElementById("fromDate").value = "";
    document.getElementById("toDate").value = "";

    // Optionally re-fetch original data (if you will add filtering later)
    axios.get(import.meta.env.VITE_BASEURL + "/workschedules")
      .then((res) => {
        setWork(res.data);
      });
  };



  return (
    <>
      <main id="main" className="main">
        <div className="pagetitle">
          <h1>General Reports</h1>
          <nav>
            <ol className="breadcrumb">
              <li class="breadcrumb-item"><a href='/dashboard' class="text-decoration-none">Home</a></li>
              <li className="breadcrumb-item"><a>General Reports</a></li>
              <li className="breadcrumb-item active">Employee Work</li>
            </ol>
          </nav>
        </div>

        <div class="container mt-4 shadow pb-4 rounded">
          <div class="row g-3 align-items-end">
            <div class="col-md-3 col-sm-6">
              <label for="employee" class="form-label fw-bold">EMPLOYEE</label>
              <select class="form-select shadow" id="employee">
                <option selected>Select Employee</option>
                {
                  employee.map((employee) => {
                    //console.log(roleData);
                    return (
                      <option key={employee.id} value={employee.id}> {employee.name} </option>
                    )
                  })
                }
              </select>
            </div>

            <div class="col-md-3 col-sm-6">
              <label for="Stutus" class="form-label fw-bold">STATUS</label>
              <select class="form-select shadow" id="status">
                <option selected>Select Status</option>
                <option value="1">Done</option>
                <option value="2">Not Done</option>
              </select>
            </div>
            <div class="col-md-3 col-sm-6">
              <label for="fromDate" class="form-label fw-bold">FROM DATE</label>
              <input type="date" class="form-control shadow" id="fromDate" />
            </div>
            <div class="col-md-3 col-sm-6">
              <label for="toDate" class="form-label fw-bold">TO DATE</label>
              <input type="date" class="form-control shadow" id="toDate" />
            </div>
          </div>
          <div class="row mt-4">
            <div class="col-12 text-center">
              <button class="btn btn-info me-2 text-white">Show</button>
              <button class="btn btn-danger me-2" onClick={handleReset}>Reset</button>
              <button class="btn btn-primary me-2" onClick={handlePrint}>Print</button>
              <button class="btn btn-success me-2" onClick={exportToExcel}>Export</button>
            </div>
          </div>
        </div>


        <div className='text-end mt-4 me-5'>
          <span className=" text-danger fw-bold h6">Total Records : {work.length}</span>
        </div>

        {/* Table */}
        <div className="container mt-4" id='printableTable'>
          <div className="card shadow-lg card-responsive ">
            <div className="card-header bg-white text-dark text-center my-3">
              <h5 className="fw-bold">Employee Work Report</h5>
            </div>
            <div className="card-body px-3">
              <div className="table-responsive">
                <table className="table table-hover table-bordered text-center align-middle">
                  <thead className="table-secondary">
                    <tr>
                      <th>No</th>
                      <th>Employee Name</th>
                      <th>Title</th>
                      <th>Description</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      work.map((eachData, index) => (
                        <tr key={eachData.id}>
                          <td>{index + 1}</td>
                          <td>{eachData.username}</td>
                          <td>{eachData.title}</td>
                          <td>{eachData.description}</td>
                          <td>{eachData.workDate}</td>
                          <td>{eachData.status}</td>
                        </tr>
                      ))
                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

      </main>
    </>
  )
}

export default EmployeeWork;