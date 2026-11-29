import { useEffect, useState } from "react";

import {
  getServices,
  createAdminService,
  updateAdminService,
  deleteAdminService,
} from "../services/api";

function AdminServices({ token }) {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    serviceName: "",
    category: "",
    description: "",
    imagePath: "",
    active: true,
  });

  // Fetch all services
  useEffect(() => {
    let cancelled = false;

    const fetchServices = async () => {
      try {
        const data = await getServices();

        if (!cancelled) {
          setServices(data);
          setError("");
        }
      } catch (err) {
        console.error("Service loading error:", err);

        if (!cancelled) {
          setError("Unable to load services.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchServices();

    return () => {
      cancelled = true;
    };
  }, []);

  // Handle form changes
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setForm({
      serviceName: "",
      category: "",
      description: "",
      imagePath: "",
      active: true,
    });

    setEditingId(null);
  };

  // Add or update service
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setMessage("");
    setSaving(true);

    const serviceData = {
      ...form,
      serviceName: form.serviceName.trim(),
      category: form.category.trim(),
      description: form.description.trim(),
      imagePath: form.imagePath.trim() || null,
    };

    try {
      if (editingId !== null) {
        await updateAdminService(editingId, serviceData, token);

        setMessage("Service updated successfully.");
      } else {
        await createAdminService(serviceData, token);

        setMessage("New service added successfully.");
      }

      const updatedServices = await getServices();

      setServices(updatedServices);

      resetForm();
    } catch (err) {
      console.error("Service save error:", err);

      if (err.response?.status === 401) {
        setError("Your admin session is invalid. Please log in again.");
      } else {
        setError(
          err.response?.data?.message ||
            err.response?.data?.error ||
            "Unable to save service.",
        );
      }
    } finally {
      setSaving(false);
    }
  };

  // Edit service
  const handleEdit = (service) => {
    setEditingId(service.id);

    setForm({
      serviceName: service.serviceName || "",
      category: service.category || "",
      description: service.description || "",
      imagePath: service.imagePath || "",
      active: service.active,
    });

    setMessage("");
    setError("");

    document
      .getElementById("admin-service-form")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  // Delete service
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this service?",
    );

    if (!confirmed) return;

    setError("");
    setMessage("");

    try {
      await deleteAdminService(id, token);

      setServices((previous) =>
        previous.filter((service) => service.id !== id),
      );

      if (editingId === id) {
        resetForm();
      }

      setMessage("Service deleted successfully.");
    } catch (err) {
      console.error("Delete service error:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data?.error ||
          "Unable to delete service.",
      );
    }
  };

  // Activate or deactivate service
  const handleToggleActive = async (service) => {
    setError("");
    setMessage("");

    const updatedData = {
      serviceName: service.serviceName,
      category: service.category,
      description: service.description,
      imagePath: service.imagePath,
      active: !service.active,
    };

    try {
      const updatedService = await updateAdminService(
        service.id,
        updatedData,
        token,
      );

      setServices((previous) =>
        previous.map((item) =>
          item.id === service.id ? updatedService : item,
        ),
      );

      setMessage("Service availability updated successfully.");
    } catch (err) {
      console.error("Service status error:", err);

      setError("Unable to update service availability.");
    }
  };

  return (
    <section className="admin-services-section" id="admin-services">
      <div className="admin-services-heading">
        <div>
          <span className="eyebrow">SERVICE MANAGEMENT</span>

          <h2>Manage Detailing Services</h2>

          <p>Add, edit and manage services offered by your studio.</p>
        </div>

        <span className="admin-service-count">{services.length} Services</span>
      </div>

      {message && <p className="admin-success">{message}</p>}

      {error && <p className="admin-error">{error}</p>}

      {/* ADD / EDIT FORM */}
      <div className="admin-service-form-card" id="admin-service-form">
        <h3>
          {editingId !== null
            ? "Edit Detailing Service"
            : "Add New Detailing Service"}
        </h3>

        <form onSubmit={handleSubmit}>
          <div className="admin-service-form-grid">
            <div className="admin-service-field">
              <label>Service Name</label>

              <input
                type="text"
                name="serviceName"
                placeholder="Enter service name"
                value={form.serviceName}
                onChange={handleChange}
                maxLength="120"
                required
              />
            </div>

            <div className="admin-service-field">
              <label>Category</label>

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                required
              >
                <option value="">Select category</option>
                <option value="Car Detailing">Car Detailing</option>
                <option value="Car Protection">Car Protection</option>
                <option value="Bike Detailing">Bike Detailing</option>
                <option value="Car Painting">Car Painting</option>
              </select>
            </div>

            <div className="admin-service-field admin-service-full">
              <label>Description</label>

              <textarea
                name="description"
                placeholder="Enter service description"
                value={form.description}
                onChange={handleChange}
                maxLength="1000"
                rows="3"
              />
            </div>

            <div className="admin-service-field admin-service-full">
              <label>Image Path (Optional)</label>

              <input
                type="text"
                name="imagePath"
                placeholder="/uploads/cars/image.jpg"
                value={form.imagePath}
                onChange={handleChange}
              />
            </div>

            <label className="admin-active-checkbox">
              <input
                type="checkbox"
                name="active"
                checked={form.active}
                onChange={handleChange}
              />
              Service is active
            </label>
          </div>

          <div className="admin-service-form-actions">
            <button
              type="submit"
              className="admin-service-save"
              disabled={saving}
            >
              {saving
                ? "Saving..."
                : editingId !== null
                  ? "Update Service"
                  : "Add Service"}
            </button>

            {editingId !== null && (
              <button
                type="button"
                className="admin-service-cancel"
                onClick={resetForm}
              >
                Cancel Edit
              </button>
            )}
          </div>
        </form>
      </div>

      {/* SERVICES TABLE */}
      <div className="admin-services-table-card">
        <h3>Existing Services</h3>

        {loading ? (
          <p>Loading services...</p>
        ) : services.length === 0 ? (
          <p>No services available. Add your first service.</p>
        ) : (
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Service Name</th>
                  <th>Category</th>
                  <th>Availability</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {services.map((service) => (
                  <tr key={service.id}>
                    <td>#{service.id}</td>

                    <td>
                      <strong>{service.serviceName}</strong>
                      <small className="admin-notes">
                        {service.description}
                      </small>
                    </td>

                    <td>{service.category}</td>

                    <td>
                      <span
                        className={`status-badge ${
                          service.active
                            ? "status-confirmed"
                            : "status-rejected"
                        }`}
                      >
                        {service.active ? "ACTIVE" : "INACTIVE"}
                      </span>
                    </td>

                    <td>
                      <div className="admin-service-actions">
                        <button
                          className="admin-service-edit"
                          onClick={() => handleEdit(service)}
                        >
                          Edit
                        </button>

                        <button
                          className="admin-service-toggle"
                          onClick={() => handleToggleActive(service)}
                        >
                          {service.active ? "Deactivate" : "Activate"}
                        </button>

                        <button
                          className="reject-button"
                          onClick={() => handleDelete(service.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminServices;
