import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all detailing services
export const getServices = async () => {
  const response = await api.get("/services");
  return response.data;
};

// Create customer booking
export const createBooking = async (bookingData) => {
  const response = await api.post("/bookings", bookingData);
  return response.data;
};

// Get all gallery images
export const getGalleryImages = async () => {
  const response = await api.get("/gallery");
  return response.data;
};

// Admin login: verify credentials using protected API
export const adminLogin = async (username, password) => {
  const token = window.btoa(`${username}:${password}`);

  await api.get("/bookings", {
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  return token;
};

// Get all bookings (Admin)
export const getAdminBookings = async (token) => {
  const response = await api.get("/bookings", {
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  return response.data;
};

// Update booking status (Admin)
export const updateBookingStatus = async (id, status, token) => {
  const response = await api.patch(
    `/bookings/${id}/status`,
    { status },
    {
      headers: {
        Authorization: `Basic ${token}`,
      },
    },
  );

  return response.data;
};

export const createAdminService = async (serviceData, token) => {
  const response = await api.post("/services", serviceData, {
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  return response.data;
};

export const updateAdminService = async (id, serviceData, token) => {
  const response = await api.put(`/services/${id}`, serviceData, {
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  return response.data;
};

export const deleteAdminService = async (id, token) => {
  const response = await api.delete(`/services/${id}`, {
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  return response.data;
};

export const deleteAdminBooking = async (id, token) => {
  const response = await api.delete(`/bookings/${id}`, {
    headers: {
      Authorization: `Basic ${token}`,
    },
  });

  return response.data;
};
export default api;
