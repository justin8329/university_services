import { useState } from "react";
import "./App.css";

// Import Components
import StudentRegistration from "./components/StudentRegistration";
import AppointmentBooking from "./components/AppointmentBooking";
import DocumentRequest from "./components/DocumentRequest";
import ICTSupport from "./components/ICTSupport";
import ServiceFeedback from "./components/ServiceFeedback";

function App() {
  const [activePage, setActivePage] = useState("Dashboard");

  const services = [
    {
      id: 1,
      title: "Student Registration",
      description: "Register your student details and academic programme.",
      icon: "📝",
    },
    {
      id: 2,
      title: "Appointment Booking",
      description: "Schedule appointments with university departments.",
      icon: "📅",
    },
    {
      id: 3,
      title: "Academic Documents",
      description: "Request transcripts and other academic documents.",
      icon: "📄",
    },
    {
      id: 4,
      title: "ICT Support",
      description: "Report LMS, portal, email and connectivity problems.",
      icon: "💻",
    },
    {
      id: 5,
      title: "Service Feedback",
      description: "Rate university services and share suggestions.",
      icon: "⭐",
    },
  ];

  return (
    <div className="app-container">

      {/* SIDEBAR */}
      <aside className="sidebar">

        <div className="logo">
          <h2>KSU</h2>

          <div>
            <h3>KISII UNIVERSITY</h3>
            <p>Student Services Portal</p>
          </div>
        </div>

        <div className="menu">

          <h4>STUDENT SERVICES</h4>

          <button
            className={activePage === "Dashboard" ? "active" : ""}
            onClick={() => setActivePage("Dashboard")}
          >
            🏠 Dashboard
          </button>

          {services.map((service) => (
            <button
              key={service.id}
              className={
                activePage === service.title ? "active" : ""
              }
              onClick={() => setActivePage(service.title)}
            >
              <span>{String(service.id).padStart(2, "0")}</span>
              {service.title}
            </button>
          ))}

        </div>

      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">

          <h3>Kisii University</h3>

          <div className="user-profile">
            <span>👤</span>
            <span>Student</span>
          </div>

        </header>

        <div className="content-area">

          <p className="breadcrumb">
            Home / {activePage}
          </p>

          {/* DASHBOARD */}
          {activePage === "Dashboard" ? (

            <>
              <section className="welcome-section">
                <h1>Welcome, Student!</h1>
                <p>
                  Access your university services in one place.
                </p>
              </section>

              <h2 className="section-title">
                Available Services
              </h2>

              <div className="services-grid">

                {services.map((service) => (
                  <div className="service-card" key={service.id}>

                    <div className="service-icon">
                      {service.icon}
                    </div>

                    <div className="service-info">

                      <h3>{service.title}</h3>

                      <p>{service.description}</p>

                      <button
                        onClick={() => setActivePage(service.title)}
                      >
                        Access Service →
                      </button>

                    </div>

                  </div>
                ))}

              </div>
            </>

          ) : activePage === "Student Registration" ? (

            <StudentRegistration />

          ) : activePage === "Appointment Booking" ? (

            <AppointmentBooking />

          ) : activePage === "Academic Documents" ? (

            <DocumentRequest />

          ) : activePage === "ICT Support" ? (

            <ICTSupport />

          ) : activePage === "Service Feedback" ? (

            <ServiceFeedback />

          ) : (

            <section className="placeholder-section">
              <h1>{activePage}</h1>

              <p>Service not found.</p>

              <button onClick={() => setActivePage("Dashboard")}>
                ← Back to Dashboard
              </button>
            </section>

          )}

        </div>

        <footer>
          SOEN 303 • Educational Prototype | No data is sent to the University
        </footer>

      </main>

    </div>
  );
}

export default App;