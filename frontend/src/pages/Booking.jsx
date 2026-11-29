import { useEffect, useState } from "react";
import { getServices, createBooking } from "../services/api";

function Booking() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    customerName: "",
    phoneNumber: "",
    serviceId: "",
    appointmentDate: "",
    appointmentTime: "",
    notes: "",
  });

  const today = new Date();
  const minDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  // Load services from Spring Boot
  useEffect(() => {
    getServices()
      .then((data) => {
        setServices(data.filter((service) => service.active));
      })
      .catch((err) => {
        console.error("Error loading services:", err);
        setError("Unable to load services.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  // Submit booking
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const bookingData = {
        ...form,
        customerName: form.customerName.trim(),
        phoneNumber: form.phoneNumber.trim(),
        serviceId: Number(form.serviceId),
        appointmentTime: form.appointmentTime + ":00",
        notes: form.notes.trim(),
      };

      const response = await createBooking(bookingData);

      setSuccess(
        `Booking submitted successfully! Your Booking ID is ${response.id}. Status: ${response.status}.`,
      );

      setForm({
        customerName: "",
        phoneNumber: "",
        serviceId: "",
        appointmentDate: "",
        appointmentTime: "",
        notes: "",
      });
    } catch (err) {
      console.error("Booking error:", err);

      setError(
        err.response?.data?.error ||
          "Unable to submit booking. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="booking-section" id="booking">
      <span className="eyebrow">YOUR VEHICLE DESERVES THE BEST</span>

      <h2>
        BOOK YOUR <span>APPOINTMENT.</span>
      </h2>

      <p>
        Choose your detailing service and request an appointment with The
        Detailing Sharks Company.
      </p>

      {loading ? (
        <p>Loading available services...</p>
      ) : (
        <form className="booking-form" onSubmit={handleSubmit}>
          <div className="form-field">
            <label>Customer Name</label>
            <input
              type="text"
              name="customerName"
              placeholder="Enter your full name"
              value={form.customerName}
              onChange={handleChange}
              maxLength="120"
              required
            />
          </div>

          <div className="form-field">
            <label>Phone Number</label>
            <input
              type="tel"
              name="phoneNumber"
              placeholder="Enter 10-digit number"
              value={form.phoneNumber}
              onChange={handleChange}
              pattern="[0-9]{10}"
              maxLength="10"
              required
            />
          </div>

          <div className="form-field full-width">
            <label>Select Detailing Service</label>
            <select
              name="serviceId"
              value={form.serviceId}
              onChange={handleChange}
              required
            >
              <option value="">Choose a service</option>

              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.serviceName}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label>Appointment Date</label>
            <input
              type="date"
              name="appointmentDate"
              min={minDate}
              value={form.appointmentDate}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <label>Appointment Time</label>
            <input
              type="time"
              name="appointmentTime"
              value={form.appointmentTime}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field full-width">
            <label>Additional Requirements</label>
            <textarea
              name="notes"
              placeholder="Tell us about your vehicle or requirements"
              value={form.notes}
              onChange={handleChange}
              maxLength="500"
              rows="4"
            />
          </div>

          {error && <p className="booking-error full-width">{error}</p>}

          {success && <p className="booking-success full-width">{success}</p>}

          <button
            type="submit"
            className="btn-primary full-width"
            disabled={submitting || services.length === 0}
          >
            {submitting ? "Submitting..." : "Submit Booking"}
          </button>
        </form>
      )}
    </section>
  );
}

export default Booking;
