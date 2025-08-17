import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router';
import Swal from 'sweetalert2';

function PMediaRO() {

    const [pmediaRo, setPMediaRo] = useState([]);
    function loadData() {
        axios.get(import.meta.env.VITE_BASEURL + "/pmediaros")
            .then((res) => {
                //  console.log(res.data);
                setPMediaRo(res.data);
            })
            .catch((error) => console.error("Error fetching pmediaro:", error));
    };
    useEffect(() => {
        loadData()
    }, [])

    // to get publication data (emedia)
    const [pmedia, setPmedia] = useState([]);
    useEffect(() => {
        axios.get(import.meta.env.VITE_BASEURL + "/pmedias")
            .then((res) => {
                // console.log(res.data);
                setPmedia(res.data);
            })
    }, [])


    // to get client data
    const [client, setClient] = useState([]);
    useEffect(() => {
        axios.get(import.meta.env.VITE_BASEURL + "/clients")
            .then((res) => {
                // console.log(res.data);
                setClient(res.data);
            })
    }, [])



    //To delete data
    function handleDelete(id) {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Yes, delete it!"
        }).then((result) => {
            if (result.isConfirmed) {
                axios.delete(import.meta.env.VITE_BASEURL + "/pmediaros/" + id)
                    .then((res) => {
                        console.log(res.data);
                        loadData(); // Refresh the data after deletion
                        Swal.fire({
                            title: "Deleted!",
                            text: "Your item has been deleted.",
                            icon: "success"
                        });
                    })
                    .catch((error) => {
                        console.error("Error deleting item:", error);
                        Swal.fire({
                            title: "Error!",
                            text: "Something went wrong. Please try again later.",
                            icon: "error"
                        });
                    });
            }
        });
    }




    //to reset form data
    const resetForm = () => {
        document.getElementById("status").value = "Select Status";
        document.getElementById("paper").value = "Select Paper";
        document.getElementById("client").value = "Select Client";
        document.getElementById("paystatus").value = "Pay Status";
        document.getElementById("fromDate2").value = "";
        document.getElementById("toDate2").value = "";
        document.getElementById("searchno").value = "";
    }


    return (
        <>
            {/* <h1>PMediaRO</h1> */}

            <main id="main" className="main">
                <div class="pagetitle">
                    <h1>P-Media RO</h1>
                    <nav>
                        <ol class="breadcrumb">
                            <li class="breadcrumb-item"><a href='/dashboard' class="text-decoration-none">Home</a></li>
                            <li class="breadcrumb-item active">P-Media RO</li>
                        </ol>
                    </nav>
                </div>

                <div class="container mt-4 shadow-lg pb-5 rounded">
                    <div className="row g-3 align-items-end">
                        <div className="col-md-3 col-sm-6">
                            <label htmlFor="status" className="form-label fw-bold">STATUS</label>
                            <select className="form-select shadow" id="status">
                                <option selected>Select Status</option>
                                <option value="pending">Pending</option>
                                <option value="approved">Approved</option>
                                <option value="rejected">Rejected</option>
                            </select>
                        </div>
                        <div className="col-md-3 col-sm-6">
                            <label htmlFor="publication" className="form-label fw-bold">PAPER</label>
                            <select className="form-select shadow" id="paper">
                                <option selected>Select Paper</option>
                                {
                                    pmedia.map((pmedia) => {
                                        //console.log(roleData);
                                        return (
                                            <option key={pmedia.id} value={pmedia.id}> {pmedia.name} </option>
                                        )
                                    })
                                }
                            </select>
                        </div>
                        <div className="col-md-3 col-sm-6">
                            <label htmlFor="client2" className="form-label fw-bold">CLIENT</label>
                            <select className="form-select shadow" id="client">
                                <option selected>Select Client</option>
                                {
                                    client.map((client) => {
                                        //console.log(roleData);
                                        return (
                                            <option key={client.id} value={client.id}> {client.name} </option>
                                        )
                                    })
                                }
                            </select>
                        </div>
                        <div className="col-md-3 col-sm-6">
                            <label htmlFor="status" className="form-label fw-bold">PAY STATUS</label>
                            <select className="form-select shadow" id="paystatus">
                                <option selected>Pay Status</option>
                                <option value="pending">All</option>
                                <option value="approved">Partially</option>
                                <option value="rejected">Fully</option>
                                <option value="rejected">Not Paid</option>
                            </select>
                        </div>

                        <div className="col-md-2 col-sm-6">
                            <label htmlFor="fromDate2" className="form-label fw-bold">FROM DATE</label>
                            <input type="date" className="form-control shadow" id="fromDate2" />
                        </div>

                        <div className="col-md-2 col-sm-6">
                            <label htmlFor="toDate2" className="form-label fw-bold">TO DATE</label>
                            <input type="date" className="form-control shadow" id="toDate2" />
                        </div>

                        <div className="col-md-3 col-sm-6">
                            <label htmlFor="toDate2" className="form-label fw-bold">SEARCH RO / INVOICE NO.</label>
                            <input type="text" className="form-control shadow" id="searchno" />
                        </div>

                        {/* <div className="col-md-1 col-sm-1"></div> */}

                        <div class="col-md-4 text-end">
                            <button class="btn btn-info text-white me-2">Show</button>
                            <button class="btn btn-danger me-2" onClick={resetForm}>Reset</button>
                            <Link to="/p-media-ro/new-pmedia-ro" class="btn btn-success me-2">Add New Ro</Link>
                        </div>

                    </div>
                </div>



                {/* Table */}
                <div className="container mt-5">
                    <div className="card shadow-lg card-responsive ">
                        {/* <div className="card-header bg-white text-dark text-center my-3">
                            <h5 className="fw-bold">P-Media RO Report</h5>
                        </div> */}
                        <div className="card-body px-3">
                            <div className="table-responsive">
                                <table className="table table-hover table-bordered text-center align-middle">
                                    <thead className="table-secondary">
                                        <tr>
                                            <th>RO No</th>
                                            <th>RO Date</th>
                                            <th>Invoice No</th>
                                            <th>Client</th>
                                            <th>Paper</th>
                                            <th>Editions</th>
                                            <th>Scheme</th>
                                            <th>RO Amount</th>
                                            <th>Invoice Count</th>
                                            <th>Discount</th>
                                            <th>GST </th>
                                            <th>Invoice Amount</th>
                                            <th>Paid</th>
                                            <th>Remaining</th>
                                            <th>Actions</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {
                                            pmediaRo.map((eachData, index) => {
                                                return (
                                                    <tr key={index}>
                                                        <td>{eachData.roNo}</td>
                                                        <td>{eachData.roDate}</td>
                                                        <td>{eachData.invoiceNo}</td>
                                                        <td>{eachData.clientId}</td>
                                                        <td>{eachData.paper}</td>
                                                        <td>{eachData.edition}</td>
                                                        <td>{eachData.scheme}</td>
                                                        <td>{eachData.roAmount}</td>
                                                        <td>{eachData.invoiceCount}</td>
                                                        <td>{eachData.discount}</td>
                                                        <td>{eachData.gstId}</td>
                                                        <td>{eachData.invoiceAmount}</td>
                                                        <td>{eachData.paid}</td>
                                                        <td>{eachData.remaining}</td>
                                                        <td className="text-center">
                                                            <div className="d-flex justify-content-center">
                                                                <Link to={"/p-media-ro/new-pmedia-ro/" + eachData.id}>
                                                                    <button className="btn btn-sm btn-primary me-2" style={{ height: "30px", width: "30px" }}>
                                                                        <i className="fas fa-edit"></i>
                                                                    </button>
                                                                </Link>
                                                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(eachData.id)} style={{ height: "30px", width: "30px" }}>
                                                                    <i className="fas fa-trash-alt"></i>
                                                                </button>
                                                            </div>

                                                            <div className="d-flex justify-content-center mt-1">
                                                                <button className="btn btn-sm btn-dark me-2" style={{ height: "30px", width: "30px" }}>
                                                                    <i className="fas fa-print"></i>
                                                                </button>
                                                            </div>
                                                        </td>
                                                    </tr>
                                                )
                                            })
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

export default PMediaRO