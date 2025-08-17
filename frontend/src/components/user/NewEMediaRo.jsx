import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function NewEMediaRo() {
    let navigate = useNavigate();
    let { id } = useParams();
    let user = JSON.parse(localStorage.getItem("user"));

    //to get client data
    const [client, setClient] = useState([]);
    function loadData() {
        axios.get(import.meta.env.VITE_BASEURL + "/clients")
            .then((res) => {
                // console.log(res.data);
                setClient(res.data);
            })
            .catch((error) => console.error("Error fetching client:", error));
    };

    useEffect(() => {
        loadData()
    }, [])

    // to emedia get data
    const [emedia, setEmedia] = useState([]);
    useEffect(() => {
        axios.get(import.meta.env.VITE_BASEURL + "/emedias")
            .then((res) => {
                // console.log(res.data);
                setEmedia(res.data);
            })
    }, [])

    // to get gst data
    const [gst, setGst] = useState([]);
    useEffect(() => {
        axios.get(import.meta.env.VITE_BASEURL + "/gsts")
            .then((res) => {
                // console.log(res.data);
                setGst(res.data);
            })
    }, [])

    //to post data
    const [emediaro, setEmediaRo] = useState({
        agencyId: user.agencyId,
        financialYear: "",
        roNo: "",
        roDate: "",
        clientId: "",
        emediaId: "",
        centers: "",
        language: "",
        caption: "",
        noOfRecords: "",
        totalSpots: "",
        totalCharges: "",
        comissionPercent: "",
        comissionAmount: "",
        chequeNo: "",
        chequeDate: "",
        bankName: "",
        roBillAmount: "",
        instructions: "",
        gstId: "",
        cgstPercent: "",
        cgstAmount: "",
        sgstPercent: "",
        sgstAmount: "",
        igstPercent: "",
        igstAmount: "",
        ccPercent: "",
        ccAmount: "",
        status: "",
    });

    // Handle Input Change
    const handleChange = (e) => {
        // console.log(e.target.value)
        setEmediaRo({ ...emediaro, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!id) {
            try {
                const response = await axios.post(`${import.meta.env.VITE_BASEURL}/emediaros`, emediaro);
                alert("E-media Ro added successfully!");
                console.log(response.data);
                setEmediaRo({ financialYear: "", roNo: "", roDate: "", clientId: "", emediaId: "", centers: "", language: "", caption: "", noOfRecords: "", totalSpots: "", totalCharges: "", comissionPercent: "", comissionAmount: "", chequeNo: "", chequeDate: "", bankName: "", roBillAmount: "", instructions: "", gstId: "", cgstPercent: "", cgstAmount: "", sgstPercent: "", sgstAmount: "", igstPercent: "", igstAmount: "", ccPercent: "", ccAmount: "", status: "", });
                // Clear form
            } catch (error) {
                console.error("Error adding E-media ro:", error);
            }
        } else {
            try {
                const response = await axios.post(`${import.meta.env.VITE_BASEURL}/emediaros`, { ...emediaro, id }); // Include ID for update
                alert("E-media Ro updated successfully!");
                console.log(response.data);
                // setId(null); // Reset ID after updating
                setEmediaRo({ financialYear: "", roNo: "", roDate: "", clientId: "", emediaId: "", centers: "", language: "", caption: "", noOfRecords: "", totalSpots: "", totalCharges: "", comissionPercent: "", comissionAmount: "", chequeNo: "", chequeDate: "", bankName: "", roBillAmount: "", instructions: "", gstId: "", cgstPercent: "", cgstAmount: "", sgstPercent: "", sgstAmount: "", igstPercent: "", igstAmount: "", ccPercent: "", ccAmount: "", status: "", });
            } catch (error) {
                console.error("Error updating E-media ro:", error);
            }
        }
        navigate("/e-media-ro"); // Redirect to the desired page after submission
    };




    useEffect(() => {
        if (id) {
            axios.get(`${import.meta.env.VITE_BASEURL}/emediaros/${id}`)
                .then((res) => {
                    setEmediaRo({
                        roNo: res.data.roNo,
                        roDate: res.data.roDate,
                        clientId: res.data.clientId,
                        emediaId: res.data.emediaId,
                        centers: res.data.centers,
                        language: res.data.language,
                        caption: res.data.caption,
                        noOfRecords: res.data.noOfRecords,
                        totalSpots: res.data.totalSpots,
                        totalCharges: res.data.totalCharges,
                        comissionPercent: res.data.comissionPercent,
                        comissionAmount: res.data.comissionAmount,
                        chequeNo: res.data.chequeNo,
                        chequeDate: res.data.chequeDate,
                        bankName: res.data.bankName,
                        roBillAmount: res.data.roBillAmount,
                        instructions: res.data.instructions,
                        gstId: res.data.gstId,
                        cgstPercent: res.data.cgstPercent,
                        cgstAmount: res.data.cgstAmount,
                        sgstPercent: res.data.sgstPercent,
                        sgstAmount: res.data.sgstAmount,
                        igstPercent: res.data.igstPercent,
                        igstAmount: res.data.igstAmount,
                        ccPercent: res.data.ccPercent,
                        ccAmount: res.data.ccAmount,
                        status: res.data.status,
                        financialYear: res.data.financialYear,
                        agencyId: user.agencyId,
                    })
                })
        }
    }, [id]);


    //to reset the form
    const handleReset = () => {
        setEmediaRo({ financialYear: "", roNo: "", roDate: "", clientId: "", emediaId: "", centers: "", language: "", caption: "", noOfRecords: "", totalSpots: "", totalCharges: "", comissionPercent: "", comissionAmount: "", chequeNo: "", chequeDate: "", bankName: "", roBillAmount: "", instructions: "", gstId: "", cgstPercent: "", cgstAmount: "", sgstPercent: "", sgstAmount: "", igstPercent: "", igstAmount: "", ccPercent: "", ccAmount: "", status: "", });

    };



    return (
        <>
            {/* <h1>New E-Media Ro</h1> */}

            <main id="main" className="main">
                <div className="container mt-4">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white text-center">
                            <h5>E-Media Ro Information</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit} onReset={handleReset}>
                                {/* Row 1 - RO No, RO Date, Media Bill No, Media Bill Amount */}
                                <div className="row mb-3">
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">R. O. No</label>
                                        <div className='input-group'>
                                            <input type="text" className="form-control" onChange={handleChange} value={emediaro.roNo} name="roNo" />
                                            <button type="button" className="btn btn-primary">?</button>
                                        </div>
                                    </div>

                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">R. O. Date</label>
                                        <input type="date" className="form-control" onChange={handleChange} value={emediaro.roDate} name="roDate" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">Media Bill No</label>
                                        <input type="text" className="form-control" name="mediaBillNo" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">Media Bill Amount</label>
                                        <input type="number" className="form-control" name="mediaBillAmount" />
                                    </div>
                                </div>

                                {/* Row 2 - Client, Publication, Broadcast Center */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Client</label>
                                        <select className="form-select" name="clientId" onChange={handleChange} value={emediaro.clientId}>
                                            <option value="">Select</option>
                                            {
                                                client.map((client) => {
                                                    //console.log(client);
                                                    return (
                                                        <option key={client.id} value={client.id}> {client.name} </option>
                                                    )
                                                })
                                            }
                                        </select>
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Publication</label>
                                        <select className="form-select" name="emediaId" onChange={handleChange} value={emediaro.emediaId}>
                                            <option value="">Select</option>
                                            {
                                                emedia.map((emedia) => {
                                                    //console.log(emedia);
                                                    return (
                                                        <option key={emedia.id} value={emedia.id}> {emedia.name} </option>
                                                    )
                                                })
                                            }
                                        </select>
                                    </div>
                                </div>

                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Broadcast Center</label>
                                        <input type="text" className="form-control" name="centers" onChange={handleChange} value={emediaro.centers} />
                                    </div>
                                    <div className="col-md-6">

                                        <label className="form-label fw-bold">Language</label>
                                        <select className="form-select" onChange={handleChange} value={emediaro.language} name="language" >
                                            <option value="">Select</option>
                                            <option value="Marathi">Marathi</option>
                                        </select>
                                    </div>
                                </div>

                                {/* Row 3 - Language, Caption, No of Records, Fill Spot Location */}
                                <div className="row mb-3">
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">Caption</label>
                                        <input type="text" className="form-control" onChange={handleChange} value={emediaro.caption} name="caption" />
                                    </div>
                                    <div className="col-md-4">
                                        <label className="form-label fw-bold">No. of Records</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.noOfRecords} name="noOfRecords" />
                                    </div>
                                    <div className="col-md-4 d-flex align-items-end">
                                        <button type="button" className="btn btn-primary w-100">Fill Spot Location</button>
                                    </div>
                                </div>
                                <div class="mb-3">
                                    <input type="text" className="form-control" name="spotLocation" readOnly />
                                </div>

                                <hr className='mt-4 mb-4' />

                                {/* Row 4 - Spots, Charges, Commission, GST Tax Type */}
                                <div className="row mb-3">
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">Total Spots</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.totalSpots} name="totalSpots" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">Total Charges</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.totalCharges} name="totalCharges" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">Commission (%)</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.comissionPercent} name="comissionPercent" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">Commission Amount</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.comissionAmount} name="comissionAmount" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">GST Tax Type</label>
                                        <select className="form-select" onChange={handleChange} value={emediaro.gstId} name="gstId">
                                            <option value="">Select</option>
                                            {
                                                gst.map((gst) => {
                                                    //console.log(gst);
                                                    return (
                                                        <option key={gst.id} value={gst.id}> {gst.title} </option>
                                                    )
                                                })
                                            }
                                        </select>
                                    </div>
                                </div>

                                {/* Row 5 - GST Details */}
                                <div className="row mb-3">
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">CGST %</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.cgstPercent} name="cgstPercent" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">CGST Amount</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.cgstAmount} name="cgstAmount" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">SGST %</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.sgstPercent} name="sgstPercent" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">SGST Amount</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.sgstAmount} name="sgstAmount" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">IGST %</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.igstPercent} name="igstPercent" />
                                    </div>
                                    <div className="col-md-2">
                                        <label className="form-label fw-bold">IGST Amount</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.igstAmount} name="igstAmount" />
                                    </div>
                                </div>

                                {/* Row 6 - Payment Details */}
                                <div className="row mb-3">
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">Cheque No</label>
                                        <input type="text" className="form-control" onChange={handleChange} value={emediaro.chequeNo} name="chequeNo" />
                                    </div>
                                    <div className="col-md-3">
                                        <label className="form-label fw-bold">Cheque Date</label>
                                        <input type="date" className="form-control" onChange={handleChange} value={emediaro.chequeDate} name="chequeDate" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Bank Name</label>
                                        <input type="text" className="form-control" onChange={handleChange} value={emediaro.bankName} name="bankName" />
                                    </div>
                                </div>

                                {/* Row 7 - RO Bill Amount & Instructions */}
                                <div className="row mb-3">
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">RO Bill Amount</label>
                                        <input type="number" className="form-control" onChange={handleChange} value={emediaro.roBillAmount} name="roBillAmount" />
                                    </div>
                                    <div className="col-md-6">
                                        <label className="form-label fw-bold">Instructions</label>
                                        <textarea className="form-control" onChange={handleChange} value={emediaro.instructions} name="instructions" rows="2"></textarea>
                                    </div>
                                </div>

                                {/* Buttons */}
                                <div className="d-flex justify-content-center mt-4">
                                    <button type="submit" className="btn btn-success me-2">Save</button>
                                    <button type="reset" className="btn btn-danger">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </main>


        </>
    )
}

export default NewEMediaRo