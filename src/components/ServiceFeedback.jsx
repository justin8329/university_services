import { useState } from "react";

function ServiceFeedback() {
  const [formData, setFormData] = useState({
    serviceCategory: "",
    rating: "",
    comments: "",
    anonymous: false,
  });

  const [submitted, setSubmitted] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // Submit feedback
  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  // Reset form
  const handleReset = () => {
    setFormData({
      serviceCategory: "",
      rating: "",
      comments: "",
      anonymous: false,
    });

    setSubmitted(false);
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h2>University Service Feedback</h2>
        <p>Share your experience and help improve university services.</p>
      </div>

      {!submitted ? (

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label>Service Category</label>

            <select
              name="serviceCategory"
              value={formData.serviceCategory}
              onChange={handleChange}
              required
            >
              <option value="">Select Service</option>
              <option value="Academic Services">Academic Services</option>
              <option value="Library Services">Library Services</option>
              <option value="ICT Services">ICT Services</option>
              <option value="Finance Services">Finance Services</option>
              <option value="Student Affairs">Student Affairs</option>
              <option value="Accommodation">Accommodation</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="form-group">
            <label>Satisfaction Rating</label>

            <div className="rating-group">

              {[1, 2, 3, 4, 5].map((number) => (
                <label key={number} className="rating-option">

                  <input
                    type="radio"
                    name="rating"
                    value={number}
                    checked={formData.rating === String(number)}
                    onChange={handleChange}
                    required
                  />

                  <span>{number} ⭐</span>

                </label>
              ))}

            </div>

            <p className="rating-hint">
              1 = Very Poor | 5 = Excellent
            </p>
          </div>

          <div className="form-group">
            <label>Feedback Comments</label>

            <textarea
              name="comments"
              rows="5"
              maxLength="500"
              placeholder="Share your comments and suggestions..."
              value={formData.comments}
              onChange={handleChange}
              required
            />

            <div className="character-counter">
              {formData.comments.length}/500 characters
            </div>
          </div>

          <div className="checkbox-group">

            <input
              type="checkbox"
              name="anonymous"
              checked={formData.anonymous}
              onChange={handleChange}
              id="anonymous"
            />

            <label htmlFor="anonymous">
              Submit feedback anonymously
            </label>

          </div>

          <button type="submit" className="submit-btn">
            Submit Feedback
          </button>

        </form>

      ) : (

        <div className="success-box">

          <h3>Feedback Submitted Successfully!</h3>

          <p>Thank you for sharing your experience.</p>

          <div className="summary-details">

            <p>
              <strong>Service Category:</strong>{" "}
              {formData.serviceCategory}
            </p>

            <p>
              <strong>Satisfaction Rating:</strong>{" "}
              {formData.rating} / 5 ⭐
            </p>

            <p>
              <strong>Comments:</strong>{" "}
              {formData.comments}
            </p>

            <p>
              <strong>Anonymous Submission:</strong>{" "}
              {formData.anonymous ? "Yes" : "No"}
            </p>

          </div>

          <button onClick={handleReset} className="submit-btn">
            Submit Another Feedback
          </button>

        </div>

      )}

    </div>
  );
}

export default ServiceFeedback;