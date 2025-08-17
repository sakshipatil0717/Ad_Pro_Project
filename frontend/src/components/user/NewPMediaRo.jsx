import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router';

function NewPMediaRo() {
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
    const [pmedia, setPmedia] = useState([]);
    useEffect(() => {
        axios.get(import.meta.env.VITE_BASEURL + "/pmedias")
            .then((res) => {
                // console.log(res.data);
                setPmedia(res.data);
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
    const [pmediaro, setPmediaRo] = useState({
        agencyId: user.agencyId,
        financialYear: "",
        roNo: "",
        roDate: "",
        clientId: "",
        pmediaId: "",
        centers: "",
        language: "",
        caption: "",
        noOfRecords: "",
        paidDays: "",
        freeDays: "",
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
        setPmediaRo({ ...pmediaro, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!id) {
            try {
                const response = await axios.post(`${import.meta.env.VITE_BASEURL}/pmediaros`, pmediaro);
                alert("P-media Ro added successfully!");
                console.log(response.data);
                setPmediaRo({ financialYear: "", roNo: "", roDate: "", clientId: "", pmediaId: "", centers: "", language: "", caption: "", noOfRecords: "", paidDays: "", freeDays: "", totalSpots: "", totalCharges: "", comissionPercent: "", comissionAmount: "", chequeNo: "", chequeDate: "", bankName: "", roBillAmount: "", instructions: "", gstId: "", cgstPercent: "", cgstAmount: "", sgstPercent: "", sgstAmount: "", igstPercent: "", igstAmount: "", ccPercent: "", ccAmount: "", status: "", });// Clear form
            } catch (error) {
                console.error("Error adding P-media ro:", error);
            }
        } else {
            try {
                const response = await axios.post(`${import.meta.env.VITE_BASEURL}/pmediaros`, { ...pmediaro, id }); // Include ID for update
                alert("P-media Ro updated successfully!");
                console.log(response.data);
                // setId(null); // Reset ID after updating
                setPmediaRo({ financialYear: "", roNo: "", roDate: "", clientId: "", pmediaId: "", centers: "", language: "", caption: "", noOfRecords: "", paidDays: "", freeDays: "", totalSpots: "", totalCharges: "", comissionPercent: "", comissionAmount: "", chequeNo: "", chequeDate: "", bankName: "", roBillAmount: "", instructions: "", gstId: "", cgstPercent: "", cgstAmount: "", sgstPercent: "", sgstAmount: "", igstPercent: "", igstAmount: "", ccPercent: "", ccAmount: "", status: "", });// Clear form
            } catch (error) {
                console.error("Error updating P-media ro:", error);
            }
        }
        navigate("/p-media-ro"); // Redirect to the desired page after submission
    };




    useEffect(() => {
        if (id) {
            axios.get(`${import.meta.env.VITE_BASEURL}/pmediaros/${id}`)
                .then((res) => {
                    setPmediaRo({
                        roNo: res.data.roNo,
                        roDate: res.data.roDate,
                        clientId: res.data.clientId,
                        pmediaId: res.data.pmediaId,
                        centers: res.data.centers,
                        language: res.data.language,
                        caption: res.data.caption,
                        noOfRecords: res.data.noOfRecords,
                        paidDays: res.data.paidDays,
                        freeDays: res.data.freeDays,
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
        setPmediaRo({ financialYear: "", roNo: "", roDate: "", clientId: "", pmediaId: "", centers: "", language: "", caption: "", noOfRecords: "", paidDays: "", freeDays: "", totalSpots: "", totalCharges: "", comissionPercent: "", comissionAmount: "", chequeNo: "", chequeDate: "", bankName: "", roBillAmount: "", instructions: "", gstId: "", cgstPercent: "", cgstAmount: "", sgstPercent: "", sgstAmount: "", igstPercent: "", igstAmount: "", ccPercent: "", ccAmount: "", status: "", });// Clear form

    };
    return (
        <>
            {/* <h1>NewPMediaRo</h1> */}

            <main id="main" className="main">
                <div class="container mt-4">
                    <div className="card shadow">
                        <div className="card-header bg-primary text-white text-center">
                            <h5>P-Media Ro Information</h5>
                        </div>
                        <div className="card-body">
                            <form onSubmit={handleSubmit} onReset={handleReset}>  
                                <div class="row mb-3">
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">R. O. No</label>
                                        <div class="input-group">
                                            <input type="text" class="form-control" onChange={handleChange} value={pmediaro.roNo} name="roNo"  />
                                            <button class="btn btn-primary" type="button">?</button>
                                        </div>
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">R. O. Date</label>
                                        <input type="date" class="form-control" onChange={handleChange} value={pmediaro.roDate} name="roDate" />
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Media Bill No</label>
                                        <input type="text" class="form-control" />
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Media Bill Amount</label>
                                        <input type="number" class="form-control" />
                                    </div>
                                </div>

                                <div class="row mb-3">
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Client</label>
                                        <select class="form-select" name="clientId" onChange={handleChange} value={pmediaro.clientId}>
                                            <option>Select</option>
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
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Newspaper</label>
                                        <select class="form-select" name="pmediaId" onChange={handleChange} value={pmediaro.pmediaId}>
                                            <option>Select</option>
                                            {
                                                pmedia.map((pmedia) => {
                                                    //console.log(pmedia);
                                                    return (
                                                        <option key={pmedia.id} value={pmedia.id}> {pmedia.name} </option>
                                                    )
                                                })
                                            }
                                        </select>
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Editions</label>
                                        <input type="text" class="form-control" name="pmediaId" onChange={handleChange} value={pmediaro.pmediaId}/>
                                    </div>
                                </div>

                                <div class="row mb-2">
                                    <div class="col-md-1 d-flex align-items-center justify-content-between">
                                        <label class="form-label fw-bold ">Scheme</label>
                                    </div>

                                    <div class="col-md-2">
                                        <label class="form-label">No of Paid Days</label>
                                        <input type="text" class="form-control" name="paidDays" onChange={handleChange} value={pmediaro.paidDays} />
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label">No of Free Days</label>
                                        <input type="text" class="form-control" name="freeDays" onChange={handleChange} value={pmediaro.freeDays} />
                                    </div>


                                    <div class="col-md-3 d-flex align-items-center justify-content-center">
                                        <label class="form-label fw-bold">Cash & Carry Commission</label>
                                    </div>

                                    <div class="col-md-2">
                                        <label class="form-label">CC Is Available</label>
                                        <select class="form-select" name="ccAmount" >
                                            <option>No</option>
                                            <option>Yes</option>
                                        </select>
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label">CC Percentage</label>
                                        <input type="number" class="form-control" name="ccPercent" onChange={handleChange} value={pmediaro.ccPercent}/>
                                    </div>
                                </div>



                                <div class="row mb-3 mt-4">
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">GST Tax Type</label>
                                        <select class="form-select" onChange={handleChange} value={pmediaro.gstId} name="gstId">
                                            <option>Select</option>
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
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">CGST%</label>
                                        <input type="number" class="form-control" onChange={handleChange} value={pmediaro.cgstPercent} name="cgstPercent" />
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">SGST%</label>
                                        <input type="number" class="form-control" onChange={handleChange} value={pmediaro.sgstPercent} name="sgstPercent"/>
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">IGST%</label>
                                        <input type="number" class="form-control" onChange={handleChange} value={pmediaro.igstPercent} name="igstPercent" />
                                    </div>

                                    <div class="col-md-4 d-flex align-items-end">
                                        <button type="button" class="btn btn-primary w-100">Show Details Form</button>
                                    </div>
                                </div>

                                <div class="mb-3">
                                    <input type="text" className="form-control" name="spotLocation" readOnly />
                                </div>

                                {/* <hr /> */}

                                <div class="row mb-3 mt-4">
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">RO Total</label>
                                        <input type="text" class="form-control" />
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">Commission Total</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.comissionAmount} name="comissionAmount"/>
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">CGST Total</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.cgstAmount} name="cgstAmount" />
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">SGST Total</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.sgstAmount} name="sgstAmount"  />
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">IGST Total</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.igstAmount} name="igstAmount"/>
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">GST Total</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.totalCharges} name="totalCharges"/>
                                    </div>
                                </div>

                                <div class="row mb-3">
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">C & C Amount</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.ccAmount} name="ccAmount"/>
                                    </div>
                                    <div class="col-md-2">
                                        <label class="form-label fw-bold">RO Bill Amount</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.roBillAmount} name="roBillAmount"/>
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Bank Name</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.bankName} name="bankName" />
                                    </div>
                                    <div class="col-md-4">
                                        <label class="form-label fw-bold">Instructions</label>
                                        <input type="text" class="form-control" onChange={handleChange} value={pmediaro.instructions} name="instructions" />
                                    </div>
                                </div>

                                <div class="text-center">
                                    <button type="submit" class="btn btn-success me-2 text-white">Save</button>
                                    <button type="reset" class="btn btn-danger">Cancel</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

            </main>



        </>
    )
}

export default NewPMediaRo