import { useState } from "react";

function StudentRegistration() {
  const [formData, setFormData] = useState({
    fullName: "",
    registrationNumber: "",
    email: "",
    programme: "",
    yearOfStudy: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);
  };

  // Confirm registration and reset form
  const handleConfirm = () => {
    setFormData({
      fullName: "",
      registrationNumber: "",
      email: "",
      programme: "",
      yearOfStudy: "",
    });

    setSubmitted(false);
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h2>Student Registration</h2>
        <p>Register your details with Kisii University.</p>
      </div>

      {!submitted ? (

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Full Name</label>

            <input
              type="text"
              name="fullName"
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              required
            />
          </div>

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
            <label>Email Address</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Programme</label>

            <select
              name="programme"
              value={formData.programme}
              onChange={handleChange}
              required
            >
              <option value="">Select Programme</option>
              <option value="Software Engineering">Software Engineering</option>
              <option value="Computer Science">Computer Science</option>
              <option value="Information Technology">Information Technology</option>
              <option value="Business Information Technology">Business Information Technology</option>
              <option value="Computer Technology">Computer Technology</option>
            </select>
          </div>

          <div className="form-group">
            <label>Year of Study</label>

            <select
              name="yearOfStudy"
              value={formData.yearOfStudy}
              onChange={handleChange}
              required
            >
              <option value="">Select Year</option>
              <option value="Year 1">Year 1</option>
              <option value="Year 2">Year 2</option>
              <option value="Year 3">Year 3</option>
              <option value="Year 4">Year 4</option>
              <option value="Year 5">Year 5</option>
            </select>
          </div>

          <button type="submit" className="submit-btn">
            Register Student
          </button>

        </form>

      ) : (

        <div className="success-box">

          <h3>Registration Successful!</h3>

          <p>Review your registration details below.</p>

          <div className="summary-details">

            <p><strong>Full Name:</strong> {formData.fullName}</p>

            <p><strong>Registration Number:</strong> {formData.registrationNumber}</p>

            <p><strong>Email:</strong> {formData.email}</p>

            <p><strong>Programme:</strong> {formData.programme}</p>

            <p><strong>Year of Study:</strong> {formData.yearOfStudy}</p>

          </div>

          <button
            onClick={handleConfirm}
            className="submit-btn"
          >
            Confirm & Reset Form
          </button>

        </div>

      )}

    </div>
  );
}

export default StudentRegistration;