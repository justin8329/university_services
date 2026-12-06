import { useState } from "react";

function DocumentRequest() {
  const [formData, setFormData] = useState({
    registrationNumber: "",
    documentType: "",
    copies: 1,
    collectionMethod: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const costPerCopy = 200;
  const totalCost = Number(formData.copies) * costPerCopy;

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Submit request
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      registrationNumber: "",
      documentType: "",
      copies: 1,
      collectionMethod: "",
    });

    setSubmitted(false);
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h2>Academic Document Request</h2>
        <p>Request official academic documents from the university.</p>
      </div>

      {!submitted ? (

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Registration Number</label>

            <input
              type="text"
              name="registrationNumber"
              placeholder="Enter registration number"
              value={formData.registrationNumber}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Document Type</label>

            <div className="radio-group">

              <label>
                <input
                  type="radio"
                  name="documentType"
                  value="Academic Transcript"
                  checked={formData.documentType === "Academic Transcript"}
                  onChange={handleChange}
                  required
                />
                Academic Transcript
              </label>

              <label>
                <input
                  type="radio"
                  name="documentType"
                  value="Provisional Results"
                  checked={formData.documentType === "Provisional Results"}
                  onChange={handleChange}
                />
                Provisional Results
              </label>

              <label>
                <input
                  type="radio"
                  name="documentType"
                  value="Certificate"
                  checked={formData.documentType === "Certificate"}
                  onChange={handleChange}
                />
                Certificate
              </label>

              <label>
                <input
                  type="radio"
                  name="documentType"
                  value="Student Clearance"
                  checked={formData.documentType === "Student Clearance"}
                  onChange={handleChange}
                />
                Student Clearance
              </label>

            </div>
          </div>

          <div className="form-group">
            <label>Number of Copies</label>

            <input
              type="number"
              name="copies"
              min="1"
              max="20"
              value={formData.copies}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Collection Method</label>

            <div className="radio-group">

              <label>
                <input
                  type="radio"
                  name="collectionMethod"
                  value="Physical Collection"
                  checked={formData.collectionMethod === "Physical Collection"}
                  onChange={handleChange}
                  required
                />
                Physical Collection
              </label>

              <label>
                <input
                  type="radio"
                  name="collectionMethod"
                  value="Email"
                  checked={formData.collectionMethod === "Email"}
                  onChange={handleChange}
                />
                Email
              </label>

            </div>
          </div>

          <div className="cost-box">
            <p>Cost per copy: <strong>KSh 200</strong></p>
            <h3>Total Cost: KSh {totalCost.toLocaleString()}</h3>
          </div>

          <button type="submit" className="submit-btn">
            Submit Document Request
          </button>

        </form>

      ) : (

        <div className="success-box">

          <h3>Document Request Submitted!</h3>

          <p>Your request details are shown below.</p>

          <div className="summary-details">

            <p>
              <strong>Registration Number:</strong>{" "}
              {formData.registrationNumber}
            </p>

            <p>
              <strong>Document Type:</strong>{" "}
              {formData.documentType}
            </p>

            <p>
              <strong>Number of Copies:</strong>{" "}
              {formData.copies}
            </p>

            <p>
              <strong>Collection Method:</strong>{" "}
              {formData.collectionMethod}
            </p>

            <p>
              <strong>Cost Per Copy:</strong> KSh 200
            </p>

            <p>
              <strong>Total Cost:</strong> KSh{" "}
              {totalCost.toLocaleString()}
            </p>

            <p>
              <strong>Status:</strong> Pending
            </p>

          </div>

          <button onClick={handleReset} className="submit-btn">
            Make Another Request
          </button>

        </div>

      )}

    </div>
  );
}

export default DocumentRequest;