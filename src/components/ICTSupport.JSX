import { useState } from "react";

function ICTSupport() {
  const [formData, setFormData] = useState({
    email: "",
    category: "",
    priority: "",
    description: "",
  });

  const [ticket, setTicket] = useState(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  // Generate support ticket
  const handleSubmit = (e) => {
    e.preventDefault();

    const referenceNumber =
      "ICT-" + Date.now().toString().slice(-8);

    setTicket({
      ...formData,
      referenceNumber,
      status: "Pending",
    });
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      email: "",
      category: "",
      priority: "",
      description: "",
    });

    setTicket(null);
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h2>ICT Support Request</h2>
        <p>Report technical problems and request ICT assistance.</p>
      </div>

      {!ticket ? (

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Student Email</label>

            <input
              type="email"
              name="email"
              placeholder="Enter your student email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Problem Category</label>

            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              required
            >
              <option value="">Select Problem Category</option>
              <option value="LMS">Learning Management System (LMS)</option>
              <option value="Student Portal">Student Portal</option>
              <option value="Internet">Internet Connectivity</option>
              <option value="Email">University Email</option>
            </select>
          </div>

          <div className="form-group">
            <label>Priority Level</label>

            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              required
            >
              <option value="">Select Priority</option>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>

          <div className="form-group">
            <label>Problem Description</label>

            <textarea
              name="description"
              rows="5"
              placeholder="Describe the technical problem you are experiencing..."
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="submit-btn">
            Submit Support Request
          </button>

        </form>

      ) : (

        <div className="success-box">

          <h3>Support Ticket Generated!</h3>

          <p>Your ICT support request has been received.</p>

          <div className="summary-details">

            <p>
              <strong>Reference Number:</strong>{" "}
              {ticket.referenceNumber}
            </p>

            <p>
              <strong>Student Email:</strong>{" "}
              {ticket.email}
            </p>

            <p>
              <strong>Problem Category:</strong>{" "}
              {ticket.category}
            </p>

            <p>
              <strong>Priority:</strong>{" "}
              {ticket.priority}
            </p>

            <p>
              <strong>Description:</strong>{" "}
              {ticket.description}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              <span style={{ color: "#d97706", fontWeight: "bold" }}>
                {ticket.status}
              </span>
            </p>

          </div>

          <button
            onClick={handleReset}
            className="submit-btn"
          >
            Submit Another Request
          </button>

        </div>

      )}

    </div>
  );
}

export default ICTSupport;