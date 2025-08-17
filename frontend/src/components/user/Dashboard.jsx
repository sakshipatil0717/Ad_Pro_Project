import React from 'react'
import { Link } from 'react-router-dom';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

// Registering necessary components from Chart.js
ChartJS.register(ArcElement, Tooltip, Legend);



function Dashboard() {

  // Sample data for the donut charts
  const data = {
    labels: ['Client Ads', 'Newspaper Ads', 'E-MEDIA R. O.', 'PRESS-MEDIA R. O.'],
    datasets: [
      {
        data: [0.04, 38.05, 74.86, 85.42], // example data, percentages
        backgroundColor: ['#ffcc00', '#36b9cc', '#1cc88a', '#f6c23e'], // colors for each section
        borderWidth: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: {
            size: 12,
            weight: 'bold',
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (tooltipItem) {
            return tooltipItem.label + ': ' + tooltipItem.raw.toFixed(2) + '%';
          },
        },
      },
    },
  };

  return (
    <>
      <main id="main" className="main">
        <div className="pagetitle">
          <h1>Dashboard</h1>
          <nav>
            <ol className="breadcrumb">
              <li className="breadcrumb-item">
                <Link class="text-decoration-none" to={"/dashboard"}>Home</Link>
              </li>
              <li className="breadcrumb-item active">Dashboard</li>
            </ol>
          </nav>
        </div>

        {/* <section className="section dashboard">
          <div className="row">
            <div className="col-lg-12">
              <div className="row">
                <div className="col-xxl-4 col-md-6">
                  <div className="card info-card sales-card">
                    <div className="filter">
                      <a className="icon" href="#" data-bs-toggle="dropdown">
                        <i className="bi bi-three-dots"></i>
                      </a>
                      <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                        <li className="dropdown-header text-start">
                          <h6>Filter</h6>
                        </li>

                        <li>
                          <a className="dropdown-item" href="#">
                            Today
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            This Month
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            This Year
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="card-body">
                      <h5 className="card-title">
                        Sales <span>| Today</span>
                      </h5>

                      <div className="d-flex align-items-center">
                        <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                          <i className="bi bi-cart"></i>
                        </div>
                        <div className="ps-3">
                          <h6>145</h6>
                          <span className="text-success small pt-1 fw-bold">
                            12%
                          </span>{" "}
                          <span className="text-muted small pt-2 ps-1">
                            increase
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-4 col-md-6">
                  <div className="card info-card revenue-card">
                    <div className="filter">
                      <a className="icon" href="#" data-bs-toggle="dropdown">
                        <i className="bi bi-three-dots"></i>
                      </a>
                      <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                        <li className="dropdown-header text-start">
                          <h6>Filter</h6>
                        </li>

                        <li>
                          <a className="dropdown-item" href="#">
                            Today
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            This Month
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            This Year
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="card-body">
                      <h5 className="card-title">
                        Revenue <span>| This Month</span>
                      </h5>

                      <div className="d-flex align-items-center">
                        <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                          <i class="fa-solid fa-indian-rupee-sign"></i>
                        </div>
                        <div className="ps-3">
                          <h6>₹3,264</h6>
                          <span className="text-success small pt-1 fw-bold">
                            8%
                          </span>{" "}
                          <span className="text-muted small pt-2 ps-1">
                            increase
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col-xxl-4 col-xl-12">
                  <div className="card info-card customers-card">
                    <div className="filter">
                      <a className="icon" href="#" data-bs-toggle="dropdown">
                        <i className="bi bi-three-dots"></i>
                      </a>
                      <ul className="dropdown-menu dropdown-menu-end dropdown-menu-arrow">
                        <li className="dropdown-header text-start">
                          <h6>Filter</h6>
                        </li>

                        <li>
                          <a className="dropdown-item" href="#">
                            Today
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            This Month
                          </a>
                        </li>
                        <li>
                          <a className="dropdown-item" href="#">
                            This Year
                          </a>
                        </li>
                      </ul>
                    </div>

                    <div className="card-body">
                      <h5 className="card-title">
                        Customers <span>| This Year</span>
                      </h5>

                      <div className="d-flex align-items-center">
                        <div className="card-icon rounded-circle d-flex align-items-center justify-content-center">
                          <i className="bi bi-people"></i>
                        </div>
                        <div className="ps-3">
                          <h6>1244</h6>
                          <span className="text-danger small pt-1 fw-bold">
                            12%
                          </span>{" "}
                          <span className="text-muted small pt-2 ps-1">
                            decrease
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        <div class="container mt-4 shadow pb-4 rounded">
          <div class="row g-3 align-items-end">
            <div class="col-md-4 col-sm-6">
              <label for="fromDate" class="form-label fw-bold">FROM DATE</label>
              <input type="date" class="form-control shadow" id="fromDate" />
            </div>
            <div class="col-md-4 col-sm-6">
              <label for="toDate" class="form-label fw-bold">TO DATE</label>
              <input type="date" class="form-control shadow" id="toDate" />
            </div>

            <div class="col-4 text-end">
              <button class="btn btn-primary me-2">Show</button>
              <button class="btn btn-danger me-2">Reset</button>
            </div>
          </div>
        </div>


        {/* ************************************************************** */}

        <div class="container pb-4 pt-5">
          <h6 class="shadow p-2 mb-4 text-uppercase fw-bold">E-MEDIA FINANCIAL STATUS</h6>
          <div class="row g-3">

            {/* <!-- Card Template --> */}
            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">RO Amount</small><br />
                  <span class="fw-bold text-success">20400131.24</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Invoice Amount</small><br />
                  <span class="fw-bold text-primary">22638873.64</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Paid Amount</small><br />
                  <span class="fw-bold text-success">10000.00</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Remaining Amount</small><br />
                  <span class="fw-bold text-primary">22628873.64</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="py-2 px-1">
                  <small class="text-muted text-uppercase">Commission Amount</small><br />
                  <span class="fw-bold text-success">868950.20</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">E-Media Gst</small><br />
                  <span class="fw-bold text-success">20400131.24</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#e55683' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">E-Media Client Gst</small><br />
                  <span class="fw-bold text-success">3433861.74</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* p-media financial status */}
        <div class="container pb-4 pt-5">
          <h6 class="shadow p-2 mb-4 text-uppercase fw-bold">P-MEDIA FINANCIAL STATUS</h6>
          <div class="row g-3">

            {/* <!-- Card Template --> */}
            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">RO Amount</small><br />
                  <span class="fw-bold text-success">20400131.24</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Invoice Amount</small><br />
                  <span class="fw-bold text-primary">22638873.64</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Paid Amount</small><br />
                  <span class="fw-bold text-success">10000.00</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Remaining Amount</small><br />
                  <span class="fw-bold text-primary">22628873.64</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="py-2 px-1">
                  <small class="text-muted text-uppercase">Commission Amount</small><br />
                  <span class="fw-bold text-success">868950.20</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">E-Media Gst</small><br />
                  <span class="fw-bold text-success">20400131.24</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#3399ff' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">E-Media Client Gst</small><br />
                  <span class="fw-bold text-success">3433861.74</span>
                </div>
              </div>
            </div>
          </div>
        </div>


        {/* invoice fincial status */}

        <div class="container pb-4 pt-5">
          <h6 class="shadow p-2 mb-4 text-uppercase fw-bold">INVOICE FINANCIAL STATUS</h6>
          <div class="row g-3">

            {/* <!-- Card Template --> */}

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#EF4444' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Invoice Amount</small><br />
                  <span class="fw-bold text-primary">14364829.93</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#EF4444' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Paid Amount</small><br />
                  <span class="fw-bold text-success">11376.00</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#EF4444' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Remaining Amount</small><br />
                  <span class="fw-bold text-primary">14353453.93</span>
                </div>
              </div>
            </div>

            <div class="col-md-3">
              <div class="d-flex bg-white border rounded shadow-sm">
                <div class="text-white d-flex align-items-center justify-content-center px-3" style={{ backgroundColor: '#EF4444' }} >
                  ₹
                </div>
                <div class="p-2">
                  <small class="text-muted text-uppercase">Invoice Gst Amount</small><br />
                  <span class="fw-bold text-success">1934890.80</span>
                </div>
              </div>
            </div>
          </div>
        </div>




        {/* ************************************************************************* */}


        {/* ------------------------------------ */}
        <div className="container mt-4">
          <div className="row">
            {/* Client Ads(%) */}
            <div className="col-md-6 mb-4">
              <div className="border p-2 text-center">
                <div className="fw-bold small mb-2">Client Ads(%)</div>
                <div className="bg-white p-3 shadow-sm d-flex justify-content-center">
                  <div style={{ width: '250px', height: '250px' }}>
                    <Doughnut data={data} options={options} />
                  </div>
                </div>
              </div>
            </div>

            {/* Newspaper Ads(%) */}
            <div className="col-md-6 mb-4">
              <div className="border p-2 text-center">
                <div className="fw-bold small mb-2">Newspaper Ads(%)</div>
                <div className="bg-white p-3 shadow-sm d-flex justify-content-center">
                  <div style={{ width: '250px', height: '250px' }}>
                    <Doughnut data={data} options={options} />
                  </div>
                </div>
              </div>
            </div>

            {/* E-MEDIA R. O.(%) */}
            <div className="col-md-6 mb-4">
              <div className="border p-2 text-center">
                <div className="fw-bold small mb-2">E-MEDIA R. O.(%)</div>
                <div className="bg-white p-3 shadow-sm d-flex justify-content-center">
                  <div style={{ width: '250px', height: '250px' }}>
                    <Doughnut data={data} options={options} />
                  </div>
                </div>
              </div>
            </div>

            {/* PRESS-MEDIA R. O.(%) */}
            <div className="col-md-6 mb-4">
              <div className="border p-2 text-center">
                <div className="fw-bold small mb-2">PRESS-MEDIA R. O.(%)</div>
                <div className="bg-white p-3 shadow-sm d-flex justify-content-center">
                  <div style={{ width: '250px', height: '250px' }}>
                    <Doughnut data={data} options={options} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      </main>
    </>
  )
}

export default Dashboard