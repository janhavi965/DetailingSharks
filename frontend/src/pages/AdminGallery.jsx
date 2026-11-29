import { useEffect, useState } from "react";
import api, { getGalleryImages } from "../services/api";

function AdminGallery({ token }) {
  const [images, setImages] = useState([]);
  const [file, setFile] = useState(null);
  const [category, setCategory] = useState("cars");

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  // Load gallery images
  const loadImages = async () => {
    try {
      const data = await getGalleryImages();

      setImages(data);
      setError("");
    } catch (err) {
      console.error("Gallery loading error:", err);
      setError("Unable to load gallery images.");
    } finally {
      setLoading(false);
    }
  };

  // Fetch images when component loads
  useEffect(() => {
    let cancelled = false;

    const fetchImages = async () => {
      try {
        const data = await getGalleryImages();

        if (!cancelled) {
          setImages(data);
          setError("");
        }
      } catch (err) {
        console.error("Gallery loading error:", err);

        if (!cancelled) {
          setError("Unable to load gallery images.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    fetchImages();

    return () => {
      cancelled = true;
    };
  }, []);

  // Upload gallery image
  const handleUpload = async (event) => {
    event.preventDefault();

    if (!file) {
      setError("Please select an image.");
      return;
    }

    const formData = new FormData();

    formData.append("file", file);
    formData.append("category", category);

    setUploading(true);
    setMessage("");
    setError("");

    try {
      const response = await api.post("/gallery/upload", formData, {
        headers: {
          Authorization: `Basic ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      console.log("Upload response:", response.data);

      setMessage("Image uploaded successfully!");

      setFile(null);
      event.target.reset();

      await loadImages();
    } catch (err) {
      console.error("Image upload error:", err);
      console.error("Server response:", err.response?.data);

      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Unable to upload image. Check the browser console.",
      );
    } finally {
      setUploading(false);
    }
  };

  // Delete gallery image
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this image?",
    );

    if (!confirmed) {
      return;
    }

    setMessage("");
    setError("");

    try {
      await api.delete(`/gallery/${id}`, {
        headers: {
          Authorization: `Basic ${token}`,
        },
      });

      setImages((previous) => previous.filter((image) => image.id !== id));

      setMessage("Image deleted successfully!");
    } catch (err) {
      console.error("Image deletion error:", err);
      console.error("Server response:", err.response?.data);

      setError(
        err.response?.data?.error ||
          err.response?.data?.message ||
          "Unable to delete image.",
      );
    }
  };

  return (
    <section className="admin-gallery-section">
      {/* Gallery Heading */}
      <div className="admin-gallery-heading">
        <h2>Gallery Management</h2>

        <p>Upload, view and manage your car and bike detailing photos.</p>
      </div>

      {/* Success and Error Messages */}
      {message && <p className="admin-success">{message}</p>}

      {error && <p className="admin-error">{error}</p>}

      {/* Upload Image Form */}
      <div className="admin-gallery-upload">
        <h3>Upload New Image</h3>

        <form onSubmit={handleUpload}>
          <div className="admin-gallery-form">
            <div>
              <label>Select Image</label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(event) => {
                  setFile(event.target.files[0] || null);
                  setError("");
                  setMessage("");
                }}
              />
            </div>

            <div>
              <label>Image Category</label>

              <select
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                <option value="cars">Car Detailing</option>
                <option value="bikes">Bike Detailing</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="admin-gallery-upload-button"
            disabled={uploading}
          >
            {uploading ? "Uploading..." : "Upload Image"}
          </button>
        </form>
      </div>

      {/* Existing Gallery Images */}
      <div className="admin-gallery-list">
        <h3>Existing Gallery Images ({images.length})</h3>

        {loading ? (
          <p>Loading images...</p>
        ) : images.length === 0 ? (
          <p>No gallery images available.</p>
        ) : (
          <div className="admin-gallery-grid">
            {images.map((image) => (
              <div className="admin-gallery-card" key={image.id}>
                <img
                  src={`http://localhost:8080${image.imagePath}`}
                  alt={image.imageName}
                  loading="lazy"
                />

                <div className="admin-gallery-card-info">
                  <div>
                    <strong>{image.imageName}</strong>
                    <span>{image.category}</span>
                  </div>

                  <button type="button" onClick={() => handleDelete(image.id)}>
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default AdminGallery;
