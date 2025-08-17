import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router'
import Swal from 'sweetalert2';



function DesignPrintInvoices() {

  const today = new Date().toISOString().split('T')[0]; // Get today's date in YYYY-MM-DD format
  const [paymentDate, setPaymentDate] = useState(today); // State to store the payment date

  // const [amount , setAmount] = useState(''); // State to store the amount
  // const [description , setDescription] = useState(''); // State to store the description

  const [client, setClient] = useState([]); // State to store the client data
  // to get state data
  function loadData() {
    axios.get(import.meta.env.VITE_BASEURL + "/clients")
      .then((res) => {
        console.log(res.data);
        setClient(res.data);
      })
      .catch((error) => console.error("Error fetching client:", error));
  };

  useEffect(() => {
    loadData()
  }, [])

  //to get the client list from the backend
  const [invoice, setInvoice] = useState([]);
  useEffect(() => {
    axios.get(import.meta.env.VITE_BASEURL + "/invoices")
      .then((res) => {
        setInvoice(res.data);
      })
  }, []);


  const [id, setId] = useState(null); // State to store the ID of the item to be updated

  // const [invoiceData, setInvoiceData] = useState(null);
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
        axios.delete(import.meta.env.VITE_BASEURL + "/invoices/" + id)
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




  //to print the client list
  const handlePrint = () => {
    const printContent = document.getElementById("printableTable").innerHTML;
    const originalContent = document.body.innerHTML;

    document.body.innerHTML = printContent;
    window.print();
    document.body.innerHTML = originalContent;
    window.location.reload(); // Refresh the page to restore the UI
  };



  return (
    <>
      <main id="main" className="main">
        <div class="pagetitle">
          <h1>Designing & Printing Invoices</h1>
          <nav>
            <ol class="breadcrumb">
              <li class="breadcrumb-item"><a href='/dashboard' class="text-decoration-none">Home</a></li>
              <li class="breadcrumb-item active">Designing & Printing Invoices</li>
            </ol>
          </nav>
        </div>

        <div class="container mt-4 shadow pb-4 rounded">
          <div class="row g-3 align-items-end">
            <div class="col-md-3 col-sm-6">
              <label for="client" class="form-label fw-bold">CLIENT</label>
              <select class="form-select shadow" id="client">
                <option selected>Select Client</option>
                {
                  client.map((client) => {
                    //console.log(clientData);
                    return (
                      <option key={client.id} value={client.id}> {client.name} </option>
                    )
                  })
                }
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
            <div class="col-md-3 col-sm-6">
              <label for="search" class="form-label fw-bold">SEARCH</label>
              <input type="text" class="form-control shadow" id="search" placeholder="Search..." />
            </div>
          </div>
          <div class="row mt-4">
            <div class="col-12 text-center">
              <button class="btn btn-primary me-2">Show</button>
              <button class="btn btn-danger me-2">Reset</button>
              <Link to="/design-print-invoices/new-invoice" className="btn btn-success">Add New Invoice</Link>
            </div>
          </div>
        </div>

        <div className='text-end mt-4 me-5'>
          <span className=" text-danger fw-bold h6">Total Records : 1</span>
        </div>

        {/* Table */}
        <div className="container mt-4" id='printableTable'>
          <div className="card shadow-lg card-responsive ">
            <div className="card-header bg-white text-dark text-center my-3">
              <h5 className="fw-bold">Invoice List</h5>
            </div>
            <div className="card-body px-3">
              <div className="table-responsive">
                <table className="table table-hover table-bordered text-center align-middle">
                  <thead className="table-secondary">
                    <tr>
                      <th>Invoice No</th>
                      <th>Invoice Date</th>
                      <th>Client</th>
                      <th>Amount</th>
                      <th>Discount</th>
                      <th>Taxable Amount</th>
                      <th>CGST %</th>
                      <th>CGST Amount</th>
                      <th>SGST %</th>
                      <th>SGST Amount</th>
                      <th>IGST %</th>
                      <th>IGST Amount</th>
                      <th>Invoice Amount</th>
                      <th>Paid</th>
                      <th>Remaining</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {
                      invoice.map((eachData, index) => {
                        return (
                          <tr key={eachData.id}>
                            <td>{index + 1}</td>
                            <td>{eachData.invoiceDate}</td>
                            <td>{eachData.clientId}</td>
                            <td>{eachData.amount}</td>
                            <td>{eachData.discount}</td>
                            <td>{eachData.taxableAmount}</td>
                            <td>{eachData.cgstPercent}</td>
                            <td>{eachData.cgstAmount}</td>
                            <td>{eachData.sgstPercent}</td>
                            <td>{eachData.sgstAmount}</td>
                            <td>{eachData.igstPercent}</td>
                            <td>{eachData.igstAmount}</td>
                            <td>{eachData.billAmount}</td>
                            <td>{eachData.paid}</td>
                            <td>{eachData.remaining}</td>
                            <td>
                              {/* First row of buttons */}
                              <div className="d-flex justify-content-center">
                                <Link to={"/design-print-invoices/new-invoice/" + eachData.id}>
                                  <button className="btn btn-sm btn-primary me-2" style={{ height: "30px", width: "30px" }}>
                                    <i className="fas fa-edit"></i>
                                  </button>
                                </Link>

                                <button className="btn btn-sm btn-danger" onClick={() => handleDelete(eachData.id)} style={{ height: "30px", width: "30px" }}>
                                  <i className="fas fa-trash-alt"></i>
                                </button>
                              </div>
                              {/* Second row of buttons */}
                              <div className="d-flex justify-content-center mt-1">
                                <button className="btn btn-sm btn-success me-2" style={{ height: "30px", width: "30px" }}
                                  data-bs-toggle="modal"
                                  data-bs-target="#invoicePaymentModal">
                                  <i className="fa-solid fa-indian-rupee-sign"></i>
                                </button>
                                <button className="btn btn-sm btn-dark" onClick={handlePrint} style={{ height: "30px", width: "30px" }}>
                                  <i className="fas fa-print"></i>
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })

                    }
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

      </main>


      {/* Invoice Payment Modal */}
      {/* <div className="modal fade" id="invoicePaymentModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">
            <div className="modal-header">
              <h5 className="modal-title text-center w-100 text-warning fw-bold">Invoice Payment Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body">
              <div className="row mb-3">
                <div className="col-md-6">
                  <p><strong>Invoice No :</strong> 11</p>
                  <p><strong>Client :</strong> abc</p>
                  <p><strong>Invoice Amount :</strong> 1200</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Invoice Date :</strong> 12-4-2025</p>
                  <p><strong>Remaining Amount :</strong> 500</p>
                </div>
              </div>

              <hr />

              <form >
                <div className="row mb-3">
                  <div className="col-md-4">
                    <label className="form-label">Payment Date</label>
                    <input type="date" className="form-control" name="paymentDate" />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Description</label>
                    <input type="text" className="form-control" name="description" />
                  </div>
                  <div className="col-md-4">
                    <label className="form-label">Amount</label>
                    <input type="number" className="form-control" name="amount" />
                  </div>
                </div>

                <div className="text-end">
                  <button type="submit" className="btn btn-success me-2">SAVE</button>
                  <button type="button" className="btn btn-danger" data-bs-dismiss="modal">CLOSE</button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div> */}



      <div className="modal fade" id="invoicePaymentModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            <div className="modal-header">
              <h5 className="modal-title text-center w-100 text-warning fw-bold">Invoice Payment Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>

            <div className="modal-body">
              <div className="row mb-3">
                <div className="col-md-6">
                  <p><strong>Invoice No :</strong> 11</p>
                  <p><strong>Client :</strong> abc</p>
                  <p><strong>Invoice Amount :</strong> ₹1200</p>
                </div>

                <div className="col-md-6">
                  <p><strong>Invoice Date :</strong> 12/04/2025</p>
                  <p><strong>Remaining Amount :</strong> ₹500</p>
                </div>
              </div>

              <hr />

              {/* Payment Form */}
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <form id="paymentForm">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Payment Date</label>
                        <input type="date" className="form-control" value={paymentDate} onChange={(e) => setPaymentDate(e.target.value)} name="paymentDate" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Amount</label>
                        <input type="number" className="form-control" name="amount" placeholder="Enter amount" />
                      </div>
                      <div className="col-12 mb-3">
                        <label className="form-label fw-bold">Description</label>
                        <input type="text" className="form-control" name="description" placeholder="Enter description" />
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Modal Footer Buttons */}
              <div className="d-flex justify-content-end">
                <button type="submit" form="paymentForm" className="btn btn-success me-2">Save</button>
                <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancel</button>
              </div>
            </div>

            <hr />

            <div className="row">
              <div className="col-lg-12">
                <div className="p-3">
                  <h5 className="text-center fw-bold mb-3">Payment List</h5>

                  <div className="table-responsive">
                    <table className="table table-bordered text-center mb-0">
                      <thead className="table-light">
                        <tr>
                          <th>No</th>
                          <th>Payment Date</th>
                          <th>Description</th>
                          <th>Amount</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {/* Replace this with dynamic rows */}
                        <tr>
                          <td>1</td>
                          <td>16/04/2025</td>
                          <td>Advance</td>
                          <td>₹500</td>
                          <td>
                            <button className="btn btn-sm btn-danger" style={{ height: "30px", width: "30px" }}>
                              <i className="fas fa-trash-alt"></i>
                            </button>
                          </td>
                        </tr>
                        {/* <tr><td colSpan="5">No Payments Found</td></tr> */}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>


          </div>
        </div>

      </div>


      <div className="modal fade" id="invoicePaymentModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-lg">
          <div className="modal-content">

            {/* Modal Header */}
            <div className="modal-header">
              <h5 className="modal-title text-center w-100 text-warning fw-bold">Invoice Payment Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>

            {/* Modal Body */}
            <div className="modal-body">
              {/* Invoice Info Header */}
              <div className="row mb-3">
                <div className="col-md-6">
                  <p><strong>Invoice No :</strong> 11</p>
                  <p><strong>Client :</strong> abc</p>
                  <p><strong>Invoice Amount :</strong> ₹1200</p>
                </div>
                <div className="col-md-6">
                  <p><strong>Invoice Date :</strong> 12/04/2025</p>
                  <p><strong>Remaining Amount :</strong> ₹500</p>
                </div>
              </div>

              <hr />

              {/* Payment Form */}
              <div className="row">
                <div className="col-lg-12 mb-3">
                  <form id="paymentForm">
                    <div className="row">
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Payment Date</label>
                        <input type="date" className="form-control" name="paymentDate" />
                      </div>
                      <div className="col-md-6 mb-3">
                        <label className="form-label fw-bold">Amount</label>
                        <input type="number" className="form-control" name="amount" placeholder="Enter amount" />
                      </div>
                      <div className="col-12 mb-3">
                        <label className="form-label fw-bold">Description</label>
                        <input type="text" className="form-control" name="description" placeholder="Enter description" />
                      </div>
                    </div>
                  </form>
                </div>
              </div>

              {/* Modal Footer Buttons */}
              <div className="d-flex justify-content-end">
                <button type="submit" form="paymentForm" className="btn btn-success me-2">Save</button>
                <button type="button" className="btn btn-danger" data-bs-dismiss="modal">Cancel</button>
              </div>
            </div>

            <hr />

            {/* Payment Table */}
            <div className="modal-body pt-0">
              <div className="row">
                <div className="col-lg-12">
                  <h5 className="text-center fw-bold mb-3">Payment List</h5>
                  <table className="table table-bordered text-center">
                    <thead className="table-light">
                      <tr>
                        <th>No</th>
                        <th>Payment Date</th>
                        <th>Description</th>
                        <th>Amount</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {/* Replace this with dynamic rows */}
                      <tr>
                        <td>1</td>
                        <td>16/04/2025</td>
                        <td>Advance</td>
                        <td>₹500</td>
                        <td>
                          <button className="btn btn-sm btn-danger" style={{ height: "30px", width: "30px" }}>
                            <i className="fas fa-trash-alt"></i>
                          </button>
                        </td>
                      </tr>
                      {/* <tr><td colSpan="5">No Payments Found</td></tr> */}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>


    </>
  )
}

export default DesignPrintInvoices