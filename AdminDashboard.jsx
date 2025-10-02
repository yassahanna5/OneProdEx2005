 import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("products");
  const [loading, setLoading] = useState(false);
  const [notification, setNotification] = useState({ show: false, message: "", type: "" });

  // Products state
  const [products, setProducts] = useState([]);
  const [editingProduct, setEditingProduct] = useState(null);
  const [viewingProduct, setViewingProduct] = useState(null);

  // Categories state
  const [categories, setCategories] = useState([]);
  const [editingCategory, setEditingCategory] = useState(null);
  const [viewingCategory, setViewingCategory] = useState(null);

  // Show notification
  const showNotification = (message, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => setNotification({ show: false, message: "", type: "" }), 3000);
  };

  // التحقق من صلاحية المستخدم
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem('user'));
    const adminEmail = "adminEngYassaHanna2030@gmail.com";
    
    if (!user || (user.role !== 'admin' && user.email !== adminEmail)) {
      navigate('/log');
      return;
    }
    
    fetchProducts();
    fetchCategories();
  }, [navigate]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("http://localhost:7000/api/products");
      setProducts(data.products || data);
    } catch (err) {
      console.error("Error fetching products:", err);
      showNotification("Failed to fetch products", "error");
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    setLoading(true);
    try {
      const { data } = await axios.get("http://localhost:7000/api/categories");
      setCategories(data.categories || data);
    } catch (err) {
      console.error("Error fetching categories:", err);
      showNotification("Failed to fetch categories", "error");
    } finally {
      setLoading(false);
    }
  };

  // -------- Products Operations --------
  const handleAddProduct = async () => {
    if (!editingProduct.title || !editingProduct.price || !editingProduct.category) {
      showNotification("Please fill in all required fields", "error");
      return;
    }

    try {
      const { data } = await axios.post("http://localhost:7000/api/products", editingProduct);
      setProducts([...products, data.product || data]);
      setEditingProduct(null);
      showNotification("Product added successfully");
      fetchProducts(); // Refresh the list
    } catch (err) {
      console.error("Error adding product:", err);
      showNotification(err.response?.data?.message || "Failed to add product", "error");
    }
  };

  const handleUpdateProduct = async () => {
    if (!editingProduct.title || !editingProduct.price || !editingProduct.category) {
      showNotification("Please fill in all required fields", "error");
      return;
    }

    try {
      const { data } = await axios.put(
        `http://localhost:7000/api/products/${editingProduct._id}`,
        editingProduct
      );
      setProducts(products.map((p) => (p._id === editingProduct._id ? data.product || data : p)));
      setEditingProduct(null);
      showNotification("Product updated successfully");
      fetchProducts(); // Refresh the list
    } catch (err) {
      console.error("Error updating product:", err);
      showNotification(err.response?.data?.message || "Failed to update product", "error");
    }
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        await axios.delete(`http://localhost:7000/api/products/${id}`);
        setProducts(products.filter((p) => p._id !== id));
        showNotification("Product deleted successfully");
      } catch (err) {
        console.error("Error deleting product:", err);
        showNotification(err.response?.data?.message || "Failed to delete product", "error");
      }
    }
  };

  // -------- Categories Operations --------
  const handleAddCategory = async () => {
    if (!editingCategory.name || !editingCategory.slug) {
      showNotification("Please fill in all required fields", "error");
      return;
    }

    try {
      const { data } = await axios.post("http://localhost:7000/api/categories", editingCategory);
      
      if (data.success) {
        setCategories([...categories, data.category]);
        setEditingCategory(null);
        showNotification(data.message || "Category added successfully");
        fetchCategories(); // Refresh the list
      } else {
        showNotification(data.message || "Failed to add category", "error");
      }
    } catch (err) {
      console.error("Error adding category:", err);
      showNotification(err.response?.data?.message || "Failed to add category", "error");
    }
  };

  const handleUpdateCategory = async () => {
    if (!editingCategory.name || !editingCategory.slug) {
      showNotification("Please fill in all required fields", "error");
      return;
    }

    try {
      const { data } = await axios.put(
        `http://localhost:7000/api/categories/${editingCategory._id}`,
        editingCategory
      );
      
      if (data.success) {
        setCategories(categories.map((c) => (c._id === editingCategory._id ? data.category : c)));
        setEditingCategory(null);
        showNotification(data.message || "Category updated successfully");
        fetchCategories(); // Refresh the list
      } else {
        showNotification(data.message || "Failed to update category", "error");
      }
    } catch (err) {
      console.error("Error updating category:", err);
      showNotification(err.response?.data?.message || "Failed to update category", "error");
    }
  };

  const handleDeleteCategory = async (id) => {
    if (window.confirm("Are you sure you want to delete this category?")) {
      try {
        const { data } = await axios.delete(`http://localhost:7000/api/categories/${id}`);
        
        if (data.success) {
          setCategories(categories.filter((c) => c._id !== id));
          showNotification(data.message || "Category deleted successfully");
        } else {
          showNotification(data.message || "Failed to delete category", "error");
        }
      } catch (err) {
        console.error("Error deleting category:", err);
        showNotification(err.response?.data?.message || "Failed to delete category", "error");
      }
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    navigate("/log");
  };

  // Auto-generate slug from name
  useEffect(() => {
    if (editingCategory && editingCategory.name && !editingCategory.slug) {
      const slug = editingCategory.name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      setEditingCategory({ ...editingCategory, slug });
    }
  }, [editingCategory?.name]);

  // Format images string for display
  const formatImages = (images) => {
    if (Array.isArray(images)) {
      return images.join(", ");
    }
    return images || "";
  };

  return (
    <div className="admin-dashboard container-fluid p-0">
      {/* Custom Notification */}
      {notification.show && (
        <div 
          className={`custom-notification ${notification.type}`}
          style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '4px',
            color: 'white',
            fontWeight: '500',
            zIndex: 1000,
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            minWidth: '300px',
            maxWidth: '400px'
          }}
        >
          {notification.message}
        </div>
      )}

      <div className="row g-0 min-vh-100">
        {/* Sidebar */}
        <div className="col-lg-2 col-md-3 bg-dark text-white">
          <div className="sidebar-content d-flex flex-column h-100">
            <div className="sidebar-header p-3 border-bottom border-secondary">
              <h2 className="h5 mb-0">Admin Panel</h2>
            </div>
            
            <div className="user-info p-3 border-bottom border-secondary d-flex justify-content-between align-items-center">
              <span>Admin User</span>
              <button onClick={handleLogout} className="btn btn-danger btn-sm">
                Logout
              </button>
            </div>
            
            <nav className="sidebar-nav flex-grow-1 p-3">
              <div className="nav flex-column nav-pills">
                <button
                  className={`nav-link text-start ${activeTab === "products" ? "active bg-primary" : "text-white"}`}
                  onClick={() => setActiveTab("products")}
                >
                  <i className="bi bi-box-seam me-2"></i>
                  Products
                </button>
                <button
                  className={`nav-link text-start mt-2 ${activeTab === "categories" ? "active bg-primary" : "text-white"}`}
                  onClick={() => setActiveTab("categories")}
                >
                  <i className="bi bi-tags me-2"></i>
                  Categories
                </button>
              </div>
            </nav>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-lg-10 col-md-9">
          <div className="main-content p-3 p-md-4">
            <div className="header mb-4">
              <h1 className="h2 mb-0">Admin Dashboard</h1>
            </div>

            {loading ? (
              <div className="loading text-center py-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-2">Loading data...</p>
              </div>
            ) : (
              <div className="content">
                {/* Products Tab */}
                {activeTab === "products" && (
                  <div className="tab-content card">
                    <div className="card-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                      <h2 className="h4 mb-2 mb-md-0">Products Management ({products.length} products)</h2>
                      <button
                        onClick={() =>
                          setEditingProduct({
                            title: "",
                            description: "",
                            price: "",
                            category: "",
                            thumbnail: "",
                            images: [],
                            discountPercentage: 0,
                            rating: 0,
                            stock: 0,
                            brand: "",
                          })
                        }
                        className="btn btn-success"
                      >
                        <i className="bi bi-plus-circle me-2"></i>
                        Add Product
                      </button>
                    </div>

                    {/* Add/Edit Product Form */}
                    {editingProduct && (
                      <div className="card-body border-bottom">
                        <h3 className="h5 mb-3">
                          {editingProduct._id ? "Edit Product" : "Add New Product"}
                        </h3>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label">Title *</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editingProduct.title}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  title: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Price *</label>
                            <input
                              type="number"
                              className="form-control"
                              value={editingProduct.price}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  price: parseFloat(e.target.value) || 0,
                                })
                              }
                              min="0"
                              step="0.01"
                              required
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Category *</label>
                            <select
                              className="form-select"
                              value={editingProduct.category}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  category: e.target.value,
                                })
                              }
                              required
                            >
                              <option value="">Select Category</option>
                              {categories.map((c) => (
                                <option key={c._id} value={c._id}>
                                  {c.name}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Stock</label>
                            <input
                              type="number"
                              className="form-control"
                              value={editingProduct.stock}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  stock: parseInt(e.target.value) || 0,
                                })
                              }
                              min="0"
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Brand</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editingProduct.brand}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  brand: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Discount Percentage</label>
                            <input
                              type="number"
                              className="form-control"
                              value={editingProduct.discountPercentage}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  discountPercentage: parseFloat(e.target.value) || 0,
                                })
                              }
                              min="0"
                              max="100"
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Rating</label>
                            <input
                              type="number"
                              className="form-control"
                              value={editingProduct.rating}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  rating: parseFloat(e.target.value) || 0,
                                })
                              }
                              min="0"
                              max="5"
                              step="0.1"
                            />
                          </div>
                          <div className="col-12">
                            <label className="form-label">Description</label>
                            <textarea
                              className="form-control"
                              value={editingProduct.description}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  description: e.target.value,
                                })
                              }
                              rows="3"
                            />
                          </div>
                          <div className="col-12">
                            <label className="form-label">Thumbnail URL</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editingProduct.thumbnail}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  thumbnail: e.target.value,
                                })
                              }
                            />
                          </div>
                          <div className="col-12">
                            <label className="form-label">Images (comma separated URLs)</label>
                            <input
                              type="text"
                              className="form-control"
                              value={formatImages(editingProduct.images)}
                              onChange={(e) =>
                                setEditingProduct({
                                  ...editingProduct,
                                  images: e.target.value.split(",").map((img) => img.trim()),
                                })
                              }
                              placeholder="https://example.com/image1.jpg, https://example.com/image2.jpg"
                            />
                          </div>
                          <div className="col-12">
                            <div className="d-flex gap-2 flex-wrap">
                              <button
                                onClick={editingProduct._id ? handleUpdateProduct : handleAddProduct}
                                className="btn btn-primary"
                              >
                                {editingProduct._id ? "Update Product" : "Add Product"}
                              </button>
                              <button
                                onClick={() => setEditingProduct(null)}
                                className="btn btn-secondary"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Product Details Modal */}
                    {viewingProduct && (
                      <div className="modal fade show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                        <div className="modal-dialog modal-lg">
                          <div className="modal-content">
                            <div className="modal-header">
                              <h3 className="modal-title h5">Product Details</h3>
                              <button
                                onClick={() => setViewingProduct(null)}
                                className="btn-close"
                              ></button>
                            </div>
                            <div className="modal-body">
                              <div className="row">
                                <div className="col-md-5">
                                  <img
                                    src={viewingProduct.thumbnail}
                                    alt={viewingProduct.title}
                                    className="img-fluid rounded"
                                    onError={(e) => {
                                      e.target.src = "https://via.placeholder.com/300x200?text=No+Image";
                                    }}
                                  />
                                </div>
                                <div className="col-md-7">
                                  <h4 className="mb-3">{viewingProduct.title}</h4>
                                  <p className="text-muted mb-3">
                                    {viewingProduct.description}
                                  </p>
                                  <div className="row g-3">
                                    <div className="col-6">
                                      <strong>Price:</strong>
                                      <div className="text-primary fw-bold">${viewingProduct.price}</div>
                                    </div>
                                    <div className="col-6">
                                      <strong>Category:</strong>
                                      <div>{viewingProduct.category?.name || "N/A"}</div>
                                    </div>
                                    <div className="col-6">
                                      <strong>Stock:</strong>
                                      <div>{viewingProduct.stock}</div>
                                    </div>
                                    <div className="col-6">
                                      <strong>Brand:</strong>
                                      <div>{viewingProduct.brand || "N/A"}</div>
                                    </div>
                                    <div className="col-6">
                                      <strong>Discount:</strong>
                                      <div>{viewingProduct.discountPercentage}%</div>
                                    </div>
                                    <div className="col-6">
                                      <strong>Rating:</strong>
                                      <div>{viewingProduct.rating}/5</div>
                                    </div>
                                  </div>
                                  {viewingProduct.images && viewingProduct.images.length > 0 && (
                                    <div className="mt-4">
                                      <h5>Additional Images:</h5>
                                      <div className="d-flex flex-wrap gap-2 mt-2">
                                        {viewingProduct.images.map((img, index) => (
                                          <img 
                                            key={index} 
                                            src={img} 
                                            alt={`${viewingProduct.title} ${index + 1}`}
                                            className="rounded"
                                            style={{width: '80px', height: '80px', objectFit: 'cover'}}
                                            onError={(e) => {
                                              e.target.src = "https://via.placeholder.com/100x100?text=No+Image";
                                            }}
                                          />
                                        ))}
                                      </div>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Products Table */}
                    <div className="card-body">
                      {products.length === 0 ? (
                        <div className="text-center py-4 text-muted">
                          <p>No products found. Add your first product!</p>
                        </div>
                      ) : (
                        <div className="table-responsive">
                          <table className="table table-striped table-hover">
                            <thead>
                              <tr>
                                <th>Image</th>
                                <th>Title</th>
                                <th>Price</th>
                                <th>Category</th>
                                <th>Stock</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {products.map((p) => (
                                <tr key={p._id}>
                                  <td>
                                    <img 
                                      src={p.thumbnail} 
                                      alt={p.title}
                                      className="rounded"
                                      style={{width: '50px', height: '50px', objectFit: 'cover'}}
                                      onError={(e) => {
                                        e.target.src = "https://via.placeholder.com/50x50?text=No+Image";
                                      }}
                                    />
                                  </td>
                                  <td className="align-middle">{p.title}</td>
                                  <td className="align-middle">${p.price}</td>
                                  <td className="align-middle">{p.category?.name || "N/A"}</td>
                                  <td className="align-middle">{p.stock}</td>
                                  <td className="align-middle">
                                    <div className="d-flex gap-1 flex-wrap">
                                      <button
                                        onClick={() => setViewingProduct(p)}
                                        className="btn btn-info btn-sm"
                                      >
                                        View
                                      </button>
                                      <button
                                        onClick={() => setEditingProduct({
                                          ...p,
                                          category: typeof p.category === 'object' && p.category?._id ? p.category._id : p.category
                                        })}
                                        className="btn btn-warning btn-sm"
                                      >
                                        Edit
                                      </button>
                                      <button
                                        onClick={() => handleDeleteProduct(p._id)}
                                        className="btn btn-danger btn-sm"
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
                  </div>
                )}

                {/* Categories Tab */}
                {activeTab === "categories" && (
                  <div className="tab-content card">
                    <div className="card-header d-flex flex-column flex-md-row justify-content-between align-items-start align-items-md-center">
                      <h2 className="h4 mb-2 mb-md-0">Categories Management ({categories.length} categories)</h2>
                      <button
                        onClick={() =>
                          setEditingCategory({
                            name: "",
                            slug: "",
                          })
                        }
                        className="btn btn-success"
                      >
                        <i className="bi bi-plus-circle me-2"></i>
                        Add Category
                      </button>
                    </div>

                    {/* Add/Edit Category Form */}
                    {editingCategory && (
                      <div className="card-body border-bottom">
                        <h3 className="h5 mb-3">
                          {editingCategory._id ? "Edit Category" : "Add New Category"}
                        </h3>
                        <div className="row g-3">
                          <div className="col-md-6">
                            <label className="form-label">Name *</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editingCategory.name}
                              onChange={(e) =>
                                setEditingCategory({
                                  ...editingCategory,
                                  name: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                          <div className="col-md-6">
                            <label className="form-label">Slug *</label>
                            <input
                              type="text"
                              className="form-control"
                              value={editingCategory.slug}
                              onChange={(e) =>
                                setEditingCategory({
                                  ...editingCategory,
                                  slug: e.target.value,
                                })
                              }
                              required
                            />
                          </div>
                          <div className="col-12">
                            <div className="d-flex gap-2 flex-wrap">
                              <button
                                onClick={editingCategory._id ? handleUpdateCategory : handleAddCategory}
                                className="btn btn-primary"
                              >
                                {editingCategory._id ? "Update Category" : "Add Category"}
                              </button>
                              <button
                                onClick={() => setEditingCategory(null)}
                                className="btn btn-secondary"
                              >
                                Cancel
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Category Details Modal */}
                    {viewingCategory && (
                      <div className="modal fade show d-block" style={{backgroundColor: 'rgba(0,0,0,0.5)'}}>
                        <div className="modal-dialog">
                          <div className="modal-content">
                            <div className="modal-header">
                              <h3 className="modal-title h5">Category Details</h3>
                              <button
                                onClick={() => setViewingCategory(null)}
                                className="btn-close"
                              ></button>
                            </div>
                            <div className="modal-body">
                              <div className="row g-3">
                                <div className="col-12">
                                  <strong>ID:</strong>
                                  <div className="text-muted font-monospace small">{viewingCategory._id}</div>
                                </div>
                                <div className="col-12">
                                  <strong>Name:</strong>
                                  <div>{viewingCategory.name}</div>
                                </div>
                                <div className="col-12">
                                  <strong>Slug:</strong>
                                  <div>{viewingCategory.slug}</div>
                                </div>
                                <div className="col-12">
                                  <strong>Created At:</strong>
                                  <div>
                                    {new Date(
                                      viewingCategory.createdAt
                                    ).toLocaleDateString()}
                                  </div>
                                </div>
                                <div className="col-12">
                                  <strong>Updated At:</strong>
                                  <div>
                                    {new Date(
                                      viewingCategory.updatedAt
                                    ).toLocaleDateString()}
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Categories Table */}
                    <div className="card-body">
                      {categories.length === 0 ? (
                        <div className="text-center py-4 text-muted">
                          <p>No categories found. Add your first category!</p>
                        </div>
                      ) : (
                        <div className="table-responsive">
                          <table className="table table-striped table-hover">
                            <thead>
                              <tr>
                                <th>ID</th>
                                <th>Name</th>
                                <th>Slug</th>
                                <th>Actions</th>
                              </tr>
                            </thead>
                            <tbody>
                              {categories.map((c) => (
                                <tr key={c._id}>
                                  <td className="font-monospace small">{c._id}</td>
                                  <td>{c.name}</td>
                                  <td>{c.slug}</td>
                                  <td>
                                    <div className="d-flex gap-1 flex-wrap">
                                      <button
                                        onClick={() => setViewingCategory(c)}
                                        className="btn btn-info btn-sm"
                                      >
                                        View
                                      </button>
                                      <button
                                        onClick={() => setEditingCategory({ ...c })}
                                        className="btn btn-warning btn-sm"
                                      >
                                        Edit
                                      </button>
                                      <button
                                        onClick={() => handleDeleteCategory(c._id)}
                                        className="btn btn-danger btn-sm"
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
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Custom CSS for Notifications */}
      <style>
        {`
          .custom-notification.success {
            background-color: #28a745;
          }
          .custom-notification.error {
            background-color: #dc3545;
          }
          .custom-notification {
            animation: slideInRight 0.3s ease-out;
          }
          @keyframes slideInRight {
            from {
              transform: translateX(100%);
              opacity: 0;
            }
            to {
              transform: translateX(0);
              opacity: 1;
            }
          }
          
          /* Responsive adjustments */
          @media (max-width: 768px) {
            .custom-notification {
              right: 10px;
              left: 10px;
              min-width: auto;
              max-width: none;
            }
          }
        `}
      </style>

      {/* Bootstrap Icons */}
      <link href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.0/font/bootstrap-icons.css" rel="stylesheet" />
    </div>
  );
}