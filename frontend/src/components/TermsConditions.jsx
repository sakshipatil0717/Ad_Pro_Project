import React from 'react'

function TermsConditions() {
    return (
        <>
            {/* <h1>TermsConditions</h1> */}

            {/* Terms & Conditions Modal */}
            <div className="modal fade" id="termsModal" tabIndex="-1" aria-labelledby="termsModalLabel" aria-hidden="true">
                <div className="modal-dialog modal-lg modal-dialog-scrollable">
                    <div className="modal-content">

                        <div className="modal-header bg-dark text-white">
                            <h5 className="modal-title" id="termsModalLabel">Terms & Conditions</h5>
                            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                        </div>

                        <div className="modal-body">
                            <h6 className="fw-bold">1. Introduction</h6>
                            <p>These Terms & Conditions apply to all agencies registering on our platform.</p>

                            <h6 className="fw-bold">2. Services</h6>
                            <p>Our agency offers digital marketing, media buying, content creation, and branding support. All services are governed by these terms.</p>

                            <h6 className="fw-bold">3. Payment & Obligations</h6>
                            <p>Clients are expected to adhere to agreed payment schedules. Delays may affect ongoing services.</p>

                            <h6 className="fw-bold">4. Intellectual Property</h6>
                            <p>All assets created during campaigns belong to the agency until full payment is completed.</p>

                            <h6 className="fw-bold">5. Termination</h6>
                            <p>Either party can terminate the contract with prior written notice. Unpaid dues will still be owed.</p>

                            <h6 className="fw-bold">6. Legal Jurisdiction</h6>
                            <p>These terms are subject to the jurisdiction of [Your Country/State].</p>

                            <p className="mt-3">By registering, you confirm that you understand and agree to abide by these Terms & Conditions.</p>
                        </div>

                        <div className="modal-footer">
                            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
                        </div>

                    </div>
                </div>
            </div>





        </>
    )
}

export default TermsConditions