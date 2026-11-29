import { useEffect, useState } from "react";

import AdminServices from "./AdminServices";
import AdminGallery from "./AdminGallery";

import {
  getAdminBookings,
  getServices,
  updateBookingStatus,
  deleteAdminBooking,
} from "../services/api";

function AdminDashboard({ token, onLogout }) {
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [updatingId, setUpdatingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);

  const [refreshKey, setRefreshKey] = useState(0);

  // Search and filter states
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Load dashboard data
  useEffect(() => {
    let cancelled = false;

    const fetchDashboard = async () => {
      try {
        const [bookingData, serviceData] = await Promise.all([
          getAdminBookings(token),
          getServices(),
        ]);

        if (!cancelled) {
          setBookings(bookingData);
          setServices(serviceData);
          setError("");
        }
      } catch (err) {
        console.error("Dashboard loading error:", err);

        if (!cancelled) {
          if (err.response?.status === 401) {
            onLogout();
          } else {
            setError("Unable to load dashboard data.");
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchDashboard();

    return () => {
      cancelled = true;
    };
  }, [token, onLogout, refreshKey]);

  // Refresh dashboard
  const handleRefresh = () => {
    setLoading(true);
    setError("");
    setMessage("");

    setRefreshKey((previous) => previous + 1);
  };

  // Confirm or reject booking
  const handleStatusChange = async (id, status) => {
    setMessage("");
    setError("");
    setUpdatingId(id);

    try {
      const updatedBooking = await updateBookingStatus(id, status, token);

      setBookings((previousBookings) =>
        previousBookings.map((booking) =>
          booking.id === id ? updatedBooking : booking,
        ),
      );

      setMessage(`Booking #${id} updated to ${status} successfully.`);
    } catch (err) {
      console.error("Status update error:", err);

      if (err.response?.status === 401) {
        onLogout();
      } else {
        setError("Unable to update booking status.");
      }
    } finally {
      setUpdatingId(null);
    }
  };

  // Delete booking
  const handleDeleteBooking = async (id) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete booking #${id}? This action cannot be undone.`,
    );

    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");
    setDeletingId(id);

    try {
      await deleteAdminBooking(id, token);

      setBookings((previousBookings) =>
        previousBookings.filter((booking) => booking.id !== id),
      );

      setMessage(`Booking #${id} deleted successfully.`);
    } catch (err) {
      console.error("Booking deletion error:", err);

      if (err.response?.status === 401) {
        onLogout();
      } else {
        setError(err.response?.data?.error || "Unable to delete booking.");
      }
    } finally {
      setDeletingId(null);
    }
  };

  // Calculate booking statistics
  const pendingCount = bookings.filter(
    (booking) => booking.status === "PENDING",
  ).length;

  const confirmedCount = bookings.filter(
    (booking) => booking.status === "CONFIRMED",
  ).length;

  const rejectedCount = bookings.filter(
    (booking) => booking.status === "REJECTED",
  ).length;

  // Get service name using service ID
  const getServiceName = (serviceId) => {
    const selectedService = services.find(
      (service) => String(service.id) === String(serviceId),
    );

    return selectedService
      ? selectedService.serviceName
      : `Service #${serviceId}`;
  };

  // Search and filter bookings
  const filteredBookings = bookings.filter((booking) => {
    const search = searchTerm.toLowerCase().trim();

    const matchesSearch =
      String(booking.customerName || "")
        .toLowerCase()
        .includes(search) ||
      String(booking.phoneNumber || "")
        .toLowerCase()
        .includes(search);

    const matchesStatus =
      statusFilter === "ALL" || booking.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="admin-dashboard">
      {/* Admin Header */}
      <header className="admin-header">
        <div className="admin-brand">
          <div className="admin-logo">DS</div>

          <div>
            <h2>THE DETAILING SHARKS</h2>
            <span>ADMIN DASHBOARD</span>
          </div>
        </div>

        <button className="admin-logout" onClick={onLogout}>
          Logout
        </button>
      </header>

      <main className="admin-main">
        {/* Dashboard Heading */}
        <div className="admin-welcome">
          <div>
            <span className="eyebrow">MANAGEMENT PANEL</span>
            <h1>Dashboard</h1>
            <p>Manage customer appointments and booking requests.</p>
          </div>

          <button
            className="admin-refresh"
            onClick={handleRefresh}
            disabled={loading}
          >
            {loading ? "Loading..." : "Refresh Bookings"}
          </button>
        </div>

        {/* Booking Statistics */}
        <div className="admin-stat-grid">
          <div className="admin-stat-card">
            <span>Total Bookings</span>
            <strong>{bookings.length}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Pending</span>
            <strong>{pendingCount}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Confirmed</span>
            <strong>{confirmedCount}</strong>
          </div>

          <div className="admin-stat-card">
            <span>Rejected</span>
            <strong>{rejectedCount}</strong>
          </div>
        </div>

        {/* Success and Error Messages */}
        {message && <p className="admin-success">{message}</p>}
        {error && <p className="admin-error">{error}</p>}

        {/* Customer Bookings */}
        <section className="admin-bookings-section">
          <h2>Customer Bookings</h2>

          {/* Search and Filter */}
          <div className="booking-controls">
            <input
              type="text"
              placeholder="Search by customer name or phone..."
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
            />

            <select
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              <option value="ALL">All Bookings</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="REJECTED">Rejected</option>
            </select>
          </div>

          {loading ? (
            <p>Loading bookings...</p>
          ) : filteredBookings.length === 0 ? (
            <p>No matching bookings found.</p>
          ) : (
            <div className="admin-table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Customer</th>
                    <th>Phone</th>
                    <th>Service</th>
                    <th>Date</th>
                    <th>Time</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredBookings.map((booking) => (
                    <tr key={booking.id}>
                      <td>#{booking.id}</td>

                      <td>{booking.customerName}</td>

                      <td>{booking.phoneNumber}</td>

                      <td>{getServiceName(booking.serviceId)}</td>

                      <td>{booking.appointmentDate}</td>

                      <td>{booking.appointmentTime}</td>

                      <td>
                        <span
                          className={`status-badge status-${String(
                            booking.status || "",
                          ).toLowerCase()}`}
                        >
                          {booking.status}
                        </span>
                      </td>

                      {/* Updated Booking Actions */}
                      <td>
                        <div className="admin-actions">
                          <button
                            className="confirm-button"
                            disabled={
                              updatingId === booking.id ||
                              deletingId === booking.id ||
                              booking.status === "CONFIRMED"
                            }
                            onClick={() =>
                              handleStatusChange(booking.id, "CONFIRMED")
                            }
                          >
                            {updatingId === booking.id
                              ? "Updating..."
                              : "Confirm"}
                          </button>

                          <button
                            className="reject-button"
                            disabled={
                              updatingId === booking.id ||
                              deletingId === booking.id ||
                              booking.status === "REJECTED"
                            }
                            onClick={() =>
                              handleStatusChange(booking.id, "REJECTED")
                            }
                          >
                            {updatingId === booking.id
                              ? "Updating..."
                              : "Reject"}
                          </button>

                          <button
                            className="reject-button"
                            disabled={
                              deletingId === booking.id ||
                              updatingId === booking.id
                            }
                            onClick={() => handleDeleteBooking(booking.id)}
                          >
                            {deletingId === booking.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Admin Service Management */}
        <AdminServices token={token} />

        {/* Admin Gallery Management */}
        <AdminGallery token={token} />
      </main>
    </div>
  );
}

export default AdminDashboard;
