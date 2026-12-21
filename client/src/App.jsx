
import { useEffect, useState } from 'react';
import API from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Add Product form states
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    sku: '',
    unit: '',
    minimumStock: '',
    description: ''
  });

  // Fetch products from backend
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/products');
      setProducts(response.data.products);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Unable to load products. Please check the backend server.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Handle changes in form fields
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // Submit new product to backend
  const handleAddProduct = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError('');

      const productData = {
        ...formData,
        minimumStock: Number(formData.minimumStock)
      };

      await API.post('/products', productData);

      alert('Product added successfully!');

      setFormData({
        name: '',
        category: '',
        sku: '',
        unit: '',
        minimumStock: '',
        description: ''
      });

      setShowForm(false);

      await fetchProducts();
    } catch (err) {
      console.error('Error adding product:', err);

      setFormError(
        err.response?.data?.message || 'Unable to add product. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: '📦',
      note: 'Products registered'
    },
    {
      title: 'Total Stock',
      value: '—',
      icon: '📊',
      note: 'Batch tracking pending'
    },
    {
      title: 'Expiring Soon',
      value: '—',
      icon: '⏳',
      note: 'Batch tracking pending'
    },
    {
      title: 'Low Stock',
      value: '—',
      icon: '⚠️',
      note: 'Stock tracking pending'
    }
  ];

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FreshChain</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          <a className="nav-link active">▦ Dashboard</a>
          <a className="nav-link">◈ Products</a>
          <a className="nav-link">▣ Inventory Batches</a>
          <a className="nav-link">◷ Expiry Tracking</a>
          <a className="nav-link">⇄ Stock Movements</a>
          <a className="nav-link">♧ Reports</a>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">P</div>
          <div>
            <strong>Administrator</strong>
            <small>Inventory Manager</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's your inventory overview.</p>
          </div>

          <div className="topbar-right">
            <span className="today">21 December 2026</span>
            <div className="profile">P</div>
          </div>
        </header>

        <section className="dashboard-heading">
          <div>
            <h1>Inventory Overview</h1>
            <p>Monitor your perishable products and stock levels.</p>
          </div>

          <button
            className="primary-button"
            onClick={() => {
              setFormError('');
              setShowForm(true);
            }}
          >
            + Add Product
          </button>
        </section>

        <section className="stats-grid">
          {stats.map((stat) => (
            <div className="stat-card" key={stat.title}>
              <div className="stat-top">
                <span>{stat.title}</span>
                <span className="stat-icon">{stat.icon}</span>
              </div>

              <h2>{stat.value}</h2>
              <p>{stat.note}</p>
            </div>
          ))}
        </section>

        <section className="content-grid">
          <div className="panel products-panel">
            <div className="panel-heading">
              <div>
                <h3>Recent Inventory</h3>
                <p>Products registered in your database</p>
              </div>

              <button className="text-button">View all →</button>
            </div>

            {loading ? (
              <p>Loading products...</p>
            ) : error ? (
              <p>{error}</p>
            ) : products.length === 0 ? (
              <p>No products found. Add your first product.</p>
            ) : (
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Product</th>
                      <th>Category</th>
                      <th>SKU</th>
                      <th>Unit</th>
                      <th>Minimum Stock</th>
                    </tr>
                  </thead>

                  <tbody>
                    {products.map((product) => (
                      <tr key={product._id}>
                        <td><strong>{product.name}</strong></td>
                        <td>{product.category}</td>
                        <td>{product.sku}</td>
                        <td>{product.unit}</td>
                        <td>{product.minimumStock}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="panel alerts-panel">
            <div className="panel-heading">
              <div>
                <h3>Expiry Alerts</h3>
                <p>Products requiring attention</p>
              </div>
            </div>

            <p>
              Expiry tracking will be available after implementing inventory batches.
            </p>
          </div>
        </section>
      </main>

      {/* Add Product Popup Form */}
      {showForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <div>
                <h2>Add New Product</h2>
                <p>Enter the product details below.</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddProduct}>
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Enter product name"
                  required
                />
              </div>

              <div className="form-group">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  placeholder="e.g. Dairy, Bakery, Beverages"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>SKU</label>
                  <input
                    type="text"
                    name="sku"
                    value={formData.sku}
                    onChange={handleInputChange}
                    placeholder="e.g. DAIRY002"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Unit</label>
                  <input
                    type="text"
                    name="unit"
                    value={formData.unit}
                    onChange={handleInputChange}
                    placeholder="e.g. Kg, Litres"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Minimum Stock</label>
                <input
                  type="number"
                  name="minimumStock"
                  value={formData.minimumStock}
                  onChange={handleInputChange}
                  placeholder="Enter minimum stock level"
                  min="0"
                  step="1"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  placeholder="Enter product description"
                  rows="3"
                />
              </div>

              {formError && (
                <p className="form-error">{formError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowForm(false)}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? 'Saving...' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
