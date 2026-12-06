import { useState } from "react";

function AppointmentBooking() {
  const [formData, setFormData] = useState({
    registrationNumber: "",
    department: "",
    appointmentDate: "",
    appointmentTime: "",
    purpose: "",
  });

  const [submitted, setSubmitted] = useState(false);

  // Get today's date
  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Submit appointment
  const handleSubmit = (e) => {
    e.preventDefault();

    setSubmitted(true);
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      registrationNumber: "",
      department: "",
      appointmentDate: "",
      appointmentTime: "",
      purpose: "",
    });

    setSubmitted(false);
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h2>Appointment Booking</h2>
        <p>Schedule an appointment with a university department.</p>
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
            <label>Department</label>

            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              required
            >
              <option value="">Select Department</option>
              <option value="Department of Computing Sciences">
                Department of Computing Sciences
              </option>
              <option value="Academic Registrar">
                Academic Registrar
              </option>
              <option value="Finance Department">
                Finance Department
              </option>
              <option value="Student Affairs">
                Student Affairs
              </option>
              <option value="ICT Department">
                ICT Department
              </option>
              <option value="Admissions Office">
                Admissions Office
              </option>
            </select>
          </div>

          <div className="form-group">
            <label>Appointment Date</label>

            <input
              type="date"
              name="appointmentDate"
              min={minDate}
              value={formData.appointmentDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Appointment Time</label>

            <input
              type="time"
              name="appointmentTime"
              value={formData.appointmentTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Purpose of Appointment</label>

            <textarea
              name="purpose"
              placeholder="Describe the reason for your appointment"
              rows="4"
              value={formData.purpose}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Book Appointment
          </button>

        </form>

      ) : (

        <div className="success-box">

          <h3>Appointment Booked Successfully!</h3>

          <p>Your appointment details are shown below.</p>

          <div className="summary-details">

            <p>
              <strong>Registration Number:</strong>{" "}
              {formData.registrationNumber}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {formData.department}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {formData.appointmentDate}
            </p>

            <p>
              <strong>Time:</strong>{" "}
              {formData.appointmentTime}
            </p>

            <p>
              <strong>Purpose:</strong>{" "}
              {formData.purpose}
            </p>

            <p>
              <strong>Status:</strong> Pending
            </p>

          </div>

          <button
            onClick={handleReset}
            className="submit-btn"
          >
            Book Another Appointment
          </button>

        </div>

      )}

    </div>
  );
}

export default AppointmentBooking;