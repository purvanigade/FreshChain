
import { useEffect, useState } from 'react';
import API from './services/api';
import './App.css';

function App() {
  const [products, setProducts] = useState([]);
  const [batches, setBatches] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [batchLoading, setBatchLoading] = useState(true);
  const [batchError, setBatchError] = useState('');

  // Low stock states
  const [lowStockProducts, setLowStockProducts] = useState([]);
  const [lowStockLoading, setLowStockLoading] = useState(true);
  const [lowStockError, setLowStockError] = useState('');

  // Stock movement states
  const [movements, setMovements] = useState([]);
  const [movementLoading, setMovementLoading] = useState(true);
  const [movementError, setMovementError] = useState('');

  const [showMovementForm, setShowMovementForm] = useState(false);
  const [savingMovement, setSavingMovement] = useState(false);
  const [movementFormError, setMovementFormError] = useState('');

  // Stock movement filters
  const [movementSearch, setMovementSearch] = useState('');
  const [movementTypeFilter, setMovementTypeFilter] = useState('all');
  const [movementStartDate, setMovementStartDate] = useState('');
  const [movementEndDate, setMovementEndDate] = useState('');

  // Inventory batch filters
  const [batchSearch, setBatchSearch] = useState('');
  const [batchStatusFilter, setBatchStatusFilter] = useState('all');
  const [batchCategoryFilter, setBatchCategoryFilter] = useState('all');

  // Expiry tracking page filters
  const [expirySearch, setExpirySearch] = useState('');
  const [expiryStatusFilter, setExpiryStatusFilter] = useState('all');

  const [movementFormData, setMovementFormData] = useState({
    product: '',
    batch: '',
    movementType: 'stock-in',
    adjustmentDirection: 'increase',
    quantity: '',
    reason: ''
  });

  const [activePage, setActivePage] = useState('Dashboard');

  // Product page filters
  const [productSearch, setProductSearch] = useState('');
  const [productCategoryFilter, setProductCategoryFilter] = useState('all');

  // Product form states
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [formError, setFormError] = useState('');
  const [editingProductId, setEditingProductId] = useState('');

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    sku: '',
    unit: '',
    minimumStock: '',
    description: ''
  });

  // Add batch form states
  const [showBatchForm, setShowBatchForm] = useState(false);
  const [savingBatch, setSavingBatch] = useState(false);
  const [batchFormError, setBatchFormError] = useState('');

  const [batchFormData, setBatchFormData] = useState({
    product: '',
    batchNumber: '',
    quantity: '',
    manufacturingDate: '',
    expiryDate: '',
    supplier: '',
    purchasePrice: ''
  });

  // Edit batch form states
  const [showEditBatchForm, setShowEditBatchForm] = useState(false);
  const [editingBatchId, setEditingBatchId] = useState('');
  const [savingEditBatch, setSavingEditBatch] = useState(false);
  const [editBatchError, setEditBatchError] = useState('');

  const [editBatchData, setEditBatchData] = useState({
    product: '',
    batchNumber: '',
    quantity: '',
    manufacturingDate: '',
    expiryDate: '',
    supplier: '',
    purchasePrice: ''
  });

  // Fetch products
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await API.get('/products');
      setProducts(response.data.products || []);
    } catch (err) {
      console.error('Error fetching products:', err);
      setError('Unable to load products. Please check the backend.');
    } finally {
      setLoading(false);
    }
  };

  // Fetch batches
  const fetchBatches = async () => {
    try {
      setBatchLoading(true);
      setBatchError('');

      const response = await API.get('/batches');
      setBatches(response.data.batches || []);
    } catch (err) {
      console.error('Error fetching batches:', err);
      setBatchError('Unable to load inventory batches.');
    } finally {
      setBatchLoading(false);
    }
  };

  // Fetch low-stock products
  const fetchLowStockProducts = async () => {
    try {
      setLowStockLoading(true);
      setLowStockError('');

      const response = await API.get('/products/alerts/low-stock');
      setLowStockProducts(response.data.lowStockProducts || []);
    } catch (err) {
      console.error('Error fetching low-stock products:', err);
      setLowStockError('Unable to load low-stock alerts.');
    } finally {
      setLowStockLoading(false);
    }
  };

  // Fetch stock movements
  const fetchMovements = async () => {
    try {
      setMovementLoading(true);
      setMovementError('');

      const response = await API.get('/stock-movements');
      setMovements(response.data.movements || []);
    } catch (err) {
      console.error('Error fetching stock movements:', err);
      setMovementError('Unable to load stock movement history.');
    } finally {
      setMovementLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchBatches();
    fetchLowStockProducts();
    fetchMovements();
  }, []);

  // Product input changes
  const handleInputChange = (event) => {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Batch input changes
  const handleBatchInputChange = (event) => {
    const { name, value } = event.target;

    setBatchFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Reset product form
  const resetProductForm = () => {
    setFormData({
      name: '',
      category: '',
      sku: '',
      unit: '',
      minimumStock: '',
      description: ''
    });
    setEditingProductId('');
    setFormError('');
    setShowForm(false);
  };

  // Open product form for editing
  const handleEditProduct = (product) => {
    setFormData({
      name: product.name || '',
      category: product.category || '',
      sku: product.sku || '',
      unit: product.unit || '',
      minimumStock: String(product.minimumStock ?? ''),
      description: product.description || ''
    });
    setEditingProductId(product._id);
    setFormError('');
    setShowForm(true);
  };

  // Add or update product
  const handleAddProduct = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setFormError('');

      const productData = {
        name: formData.name.trim(),
        category: formData.category.trim(),
        sku: formData.sku.trim(),
        unit: formData.unit.trim(),
        minimumStock: Number(formData.minimumStock),
        description: formData.description.trim()
      };

      if (editingProductId) {
        await API.put(`/products/${editingProductId}`, productData);
        alert('Product updated successfully!');
      } else {
        await API.post('/products', productData);
        alert('Product added successfully!');
      }

      resetProductForm();

      await Promise.all([
        fetchProducts(),
        fetchLowStockProducts()
      ]);
    } catch (err) {
      console.error('Error saving product:', err);

      setFormError(
        err.response?.data?.message ||
        `Unable to ${editingProductId ? 'update' : 'add'} product. Please try again.`
      );
    } finally {
      setSaving(false);
    }
  };

  // Delete product
  const handleDeleteProduct = async (product) => {
    const hasBatches = batches.some(
      (batch) => (batch.product?._id || batch.product) === product._id
    );

    if (hasBatches) {
      alert(
        'This product cannot be deleted because inventory batches are linked to it. Delete or reassign those batches first.'
      );
      return;
    }

    const confirmed = window.confirm(
      `Are you sure you want to delete "${product.name}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    try {
      await API.delete(`/products/${product._id}`);
      alert('Product deleted successfully!');

      await Promise.all([
        fetchProducts(),
        fetchLowStockProducts(),
        fetchBatches()
      ]);
    } catch (err) {
      console.error('Error deleting product:', err);
      alert(
        err.response?.data?.message ||
        'Unable to delete product. Please try again.'
      );
    }
  };

  // Add batch
  const handleAddBatch = async (event) => {
    event.preventDefault();

    try {
      setSavingBatch(true);
      setBatchFormError('');

      const batchData = {
        product: batchFormData.product,
        batchNumber: batchFormData.batchNumber.trim(),
        quantity: Number(batchFormData.quantity),
        manufacturingDate: batchFormData.manufacturingDate
          ? new Date(batchFormData.manufacturingDate).toISOString()
          : null,
        expiryDate: new Date(batchFormData.expiryDate).toISOString(),
        supplier: batchFormData.supplier.trim(),
        purchasePrice: Number(batchFormData.purchasePrice)
      };

      await API.post('/batches', batchData);

      alert('Inventory batch added successfully!');

      setBatchFormData({
        product: '',
        batchNumber: '',
        quantity: '',
        manufacturingDate: '',
        expiryDate: '',
        supplier: '',
        purchasePrice: ''
      });

      setShowBatchForm(false);

      await fetchBatches();
      await fetchLowStockProducts();
    } catch (err) {
      console.error('Error adding batch:', err);

      setBatchFormError(
        err.response?.data?.message ||
        'Unable to add batch. Please check the entered details.'
      );
    } finally {
      setSavingBatch(false);
    }
  };

  // Open edit batch form
  const handleEditBatchClick = (batch) => {
    setEditingBatchId(batch._id);
    setEditBatchError('');

    setEditBatchData({
      product: batch.product?._id || '',
      batchNumber: batch.batchNumber || '',
      quantity: String(batch.quantity ?? ''),
      manufacturingDate: batch.manufacturingDate
        ? new Date(batch.manufacturingDate).toISOString().slice(0, 10)
        : '',
      expiryDate: batch.expiryDate
        ? new Date(batch.expiryDate).toISOString().slice(0, 10)
        : '',
      supplier: batch.supplier || '',
      purchasePrice: String(batch.purchasePrice ?? '')
    });

    setShowEditBatchForm(true);
  };

  // Edit batch input changes
  const handleEditBatchInputChange = (event) => {
    const { name, value } = event.target;

    setEditBatchData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  };

  // Update batch
  const handleUpdateBatch = async (event) => {
    event.preventDefault();

    try {
      setSavingEditBatch(true);
      setEditBatchError('');

      const updatedBatchData = {
        product: editBatchData.product,
        batchNumber: editBatchData.batchNumber.trim(),
        quantity: Number(editBatchData.quantity),
        manufacturingDate: editBatchData.manufacturingDate
          ? new Date(editBatchData.manufacturingDate).toISOString()
          : null,
        expiryDate: new Date(editBatchData.expiryDate).toISOString(),
        supplier: editBatchData.supplier.trim(),
        purchasePrice: Number(editBatchData.purchasePrice)
      };

      await API.put(`/batches/${editingBatchId}`, updatedBatchData);

      alert('Inventory batch updated successfully!');

      setShowEditBatchForm(false);
      setEditingBatchId('');

      await fetchBatches();
      await fetchLowStockProducts();
    } catch (err) {
      console.error('Error updating batch:', err);

      setEditBatchError(
        err.response?.data?.message ||
        'Unable to update batch. Please check the entered details.'
      );
    } finally {
      setSavingEditBatch(false);
    }
  };

  // Delete batch
  const handleDeleteBatch = async (batchId, batchNumber) => {
    const confirmDelete = window.confirm(
      `Are you sure you want to delete batch ${batchNumber}?`
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/batches/${batchId}`);

      alert('Inventory batch deleted successfully!');

      await fetchBatches();
      await fetchLowStockProducts();
    } catch (err) {
      console.error('Error deleting batch:', err);

      alert(
        err.response?.data?.message ||
        'Unable to delete inventory batch. Please try again.'
      );
    }
  };

  // Stock movement input changes
  const handleMovementInputChange = (event) => {
    const { name, value } = event.target;

    setMovementFormData((previousData) => ({
      ...previousData,
      [name]: value,
      ...(name === 'product' ? { batch: '' } : {})
    }));
  };

  // Batches for selected product
  const selectedProductBatches = batches.filter(
    (batch) => batch.product?._id === movementFormData.product
  );

  // Open movement form
  const handleOpenMovementForm = () => {
    setMovementFormError('');

    setMovementFormData({
      product: '',
      batch: '',
      movementType: 'stock-in',
      adjustmentDirection: 'increase',
      quantity: '',
      reason: ''
    });

    setShowMovementForm(true);
  };

  // Add stock movement
  const handleAddMovement = async (event) => {
    event.preventDefault();

    try {
      setSavingMovement(true);
      setMovementFormError('');

      const movementData = {
        product: movementFormData.product,
        batch: movementFormData.batch,
        movementType: movementFormData.movementType,
        quantity: Number(movementFormData.quantity),
        reason: movementFormData.reason.trim()
      };

      if (movementFormData.movementType === 'adjustment') {
        movementData.adjustmentDirection =
          movementFormData.adjustmentDirection;
      }

      await API.post('/stock-movements', movementData);

      alert('Stock movement recorded successfully!');

      setShowMovementForm(false);

      setMovementFormData({
        product: '',
        batch: '',
        movementType: 'stock-in',
        adjustmentDirection: 'increase',
        quantity: '',
        reason: ''
      });

      await Promise.all([
        fetchBatches(),
        fetchLowStockProducts(),
        fetchMovements()
      ]);
    } catch (err) {
      console.error('Error recording stock movement:', err);

      setMovementFormError(
        err.response?.data?.message ||
        'Unable to record stock movement. Please try again.'
      );
    } finally {
      setSavingMovement(false);
    }
  };

  // Dashboard calculations
  const totalStock = batches.reduce(
    (total, batch) => total + Number(batch.quantity || 0),
    0
  );

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const sevenDaysLater = new Date(today);
  sevenDaysLater.setDate(sevenDaysLater.getDate() + 7);

  const expiredBatches = batches.filter((batch) => {
    const expiry = new Date(batch.expiryDate);
    expiry.setHours(0, 0, 0, 0);
    return expiry < today;
  });

  const expiringSoonBatches = batches.filter((batch) => {
    const expiry = new Date(batch.expiryDate);
    expiry.setHours(0, 0, 0, 0);
    return expiry >= today && expiry <= sevenDaysLater;
  });

  const expiringSoon = expiringSoonBatches.length;

  const stats = [
    {
      title: 'Total Products',
      value: products.length,
      icon: '📦',
      note: 'Products registered'
    },
    {
      title: 'Total Stock',
      value: totalStock,
      icon: '📊',
      note: 'Units across all batches'
    },
    {
      title: 'Expiring Soon',
      value: expiringSoon,
      icon: '⏳',
      note: 'Within the next 7 days'
    },
    {
      title: 'Low Stock',
      value: lowStockProducts.length,
      icon: '⚠️',
      note: 'Products requiring restocking'
    }
  ];

  // Format dates
  const formatDate = (date) => {
    if (!date) return 'N/A';

    return new Date(date).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric'
    });
  };

  // Expiry status
  const getExpiryStatus = (expiryDate) => {
    const expiry = new Date(expiryDate);
    expiry.setHours(0, 0, 0, 0);

    const difference = Math.ceil(
      (expiry - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) return 'Expired';
    if (difference <= 7) return 'Expiring Soon';

    return 'Fresh';
  };

  // Movement label
  const getMovementLabel = (movement) => {
    if (movement.movementType === 'stock-in') return 'Stock In';
    if (movement.movementType === 'stock-out') return 'Stock Out';

    if (movement.movementType === 'adjustment') {
      return movement.adjustmentDirection === 'decrease'
        ? 'Adjustment - Decrease'
        : 'Adjustment - Increase';
    }

    return movement.movementType;
  };

  // Filter inventory batches
  const filteredBatches = batches.filter((batch) => {
    const searchText = batchSearch.toLowerCase().trim();

    const productName = batch.product?.name?.toLowerCase() || '';
    const batchNumber = batch.batchNumber?.toLowerCase() || '';
    const sku = batch.product?.sku?.toLowerCase() || '';
    const category = batch.product?.category || '';

    const matchesSearch =
      productName.includes(searchText) ||
      batchNumber.includes(searchText) ||
      sku.includes(searchText);

    const matchesStatus =
      batchStatusFilter === 'all' ||
      getExpiryStatus(batch.expiryDate) === batchStatusFilter;

    const matchesCategory =
      batchCategoryFilter === 'all' ||
      category === batchCategoryFilter;

    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Filter batches on the dedicated Expiry Tracking page
  const filteredExpiryBatches = batches.filter((batch) => {
    const searchText = expirySearch.toLowerCase().trim();
    const productName = batch.product?.name?.toLowerCase() || '';
    const batchNumber = batch.batchNumber?.toLowerCase() || '';
    const sku = batch.product?.sku?.toLowerCase() || '';

    const matchesSearch =
      productName.includes(searchText) ||
      batchNumber.includes(searchText) ||
      sku.includes(searchText);

    const matchesStatus =
      expiryStatusFilter === 'all' ||
      getExpiryStatus(batch.expiryDate) === expiryStatusFilter;

    return matchesSearch && matchesStatus;
  });

  const clearExpiryFilters = () => {
    setExpirySearch('');
    setExpiryStatusFilter('all');
  };

  // Clear batch filters
  const clearBatchFilters = () => {
    setBatchSearch('');
    setBatchStatusFilter('all');
    setBatchCategoryFilter('all');
  };

  // Filter stock movements
  const filteredMovements = movements.filter((movement) => {
    const searchText = movementSearch.toLowerCase().trim();

    const productName =
      movement.product?.name?.toLowerCase() || '';

    const batchNumber =
      movement.batch?.batchNumber?.toLowerCase() || '';

    const sku =
      movement.product?.sku?.toLowerCase() || '';

    const matchesSearch =
      productName.includes(searchText) ||
      batchNumber.includes(searchText) ||
      sku.includes(searchText);

    const matchesType =
      movementTypeFilter === 'all' ||
      movement.movementType === movementTypeFilter;

    const movementDate = new Date(movement.movementDate);

    const movementDay = new Date(
      movementDate.getFullYear(),
      movementDate.getMonth(),
      movementDate.getDate()
    );

    const startDate = movementStartDate
      ? new Date(`${movementStartDate}T00:00:00`)
      : null;

    const endDate = movementEndDate
      ? new Date(`${movementEndDate}T23:59:59`)
      : null;

    const matchesStartDate =
      !startDate || movementDay >= startDate;

    const matchesEndDate =
      !endDate || movementDay <= endDate;

    return (
      matchesSearch &&
      matchesType &&
      matchesStartDate &&
      matchesEndDate
    );
  });

  // Clear movement filters
  const clearMovementFilters = () => {
    setMovementSearch('');
    setMovementTypeFilter('all');
    setMovementStartDate('');
    setMovementEndDate('');
  };

  // Filter products on the Products page
  const filteredProducts = products.filter((product) => {
    const searchText = productSearch.toLowerCase().trim();
    const matchesSearch =
      (product.name || '').toLowerCase().includes(searchText) ||
      (product.sku || '').toLowerCase().includes(searchText) ||
      (product.category || '').toLowerCase().includes(searchText);

    const matchesCategory =
      productCategoryFilter === 'all' ||
      product.category === productCategoryFilter;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="app-container">

      {/* Sidebar */}
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-icon">F</span>
          <span>FreshChain</span>
        </div>

        <p className="menu-label">MENU</p>

        <nav>
          <a
            href="#dashboard"
            className={`nav-link ${activePage === 'Dashboard' ? 'active' : ''}`}
            onClick={() => setActivePage('Dashboard')}
          >
            ▦ Dashboard
          </a>

          <a
            href="#products"
            className={`nav-link ${activePage === 'Products' ? 'active' : ''}`}
            onClick={(event) => {
              event.preventDefault();
              setActivePage('Products');
            }}
          >
            ◈ Products
          </a>

          <a
            href="#batches"
            className={`nav-link ${activePage === 'Inventory Batches' ? 'active' : ''}`}
            onClick={() => setActivePage('Inventory Batches')}
          >
            ▣ Inventory Batches
          </a>

          <a
            href="#expiry"
            className={`nav-link ${activePage === 'Expiry Tracking' ? 'active' : ''}`}
            onClick={(event) => {
              event.preventDefault();
              setActivePage('Expiry Tracking');
            }}
          >
            ◷ Expiry Tracking
          </a>

          <a
            href="#movements"
            className={`nav-link ${activePage === 'Stock Movements' ? 'active' : ''}`}
            onClick={() => setActivePage('Stock Movements')}
          >
            ⇄ Stock Movements
          </a>

          <a
            href="#reports"
            className="nav-link"
            onClick={() => setActivePage('Dashboard')}
          >
            ♧ Reports
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="user-avatar">P</div>
          <div>
            <strong>Administrator</strong>
            <small>Inventory Manager</small>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <main className="main-content">

        <header className="topbar">
          <div>
            <h2>{activePage}</h2>
            <p>Welcome back! Here's your inventory overview.</p>
          </div>

          <div className="topbar-right">
            <span className="today">
              {new Date().toLocaleDateString('en-IN', {
                day: '2-digit',
                month: 'long',
                year: 'numeric'
              })}
            </span>

            <div className="profile">P</div>
          </div>
        </header>

        {/* Dashboard */}
        {activePage === 'Dashboard' && (
          <>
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

              {/* Recent Inventory */}
              <div className="panel products-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Recent Inventory</h3>
                    <p>Products registered in your database</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => setActivePage('Inventory Batches')}
                  >
                    View batches →
                  </button>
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

              {/* Expiry Alerts */}
              <div className="panel alerts-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Expiry Alerts</h3>
                    <p>Expired and soon-to-expire inventory batches</p>
                  </div>
                </div>

                {batchLoading ? (
                  <p>Loading expiry information...</p>
                ) : batchError ? (
                  <p>{batchError}</p>
                ) : expiredBatches.length === 0 &&
                  expiringSoonBatches.length === 0 ? (
                  <p>No expired or soon-to-expire batches.</p>
                ) : (
                  <>
                    {expiredBatches.length > 0 && (
                      <div style={{ marginBottom: '15px' }}>
                        <h4 style={{ color: '#dc2626' }}>
                          Expired Batches ({expiredBatches.length})
                        </h4>

                        {expiredBatches.map((batch) => (
                          <div
                            key={batch._id}
                            style={{
                              padding: '10px 0',
                              borderBottom: '1px solid #eee'
                            }}
                          >
                            <strong>
                              {batch.product?.name || 'Unknown Product'}
                            </strong>
                            <p style={{ margin: '5px 0' }}>
                              Batch: {batch.batchNumber}
                            </p>
                            <p style={{ margin: '5px 0' }}>
                              Expired on: {formatDate(batch.expiryDate)}
                            </p>
                            <span style={{
                              color: '#dc2626',
                              fontWeight: '600',
                              fontSize: '13px'
                            }}>
                              Expired
                            </span>
                          </div>
                        ))}
                      </div>
                    )}

                    {expiringSoonBatches.length > 0 && (
                      <div>
                        <h4 style={{ color: '#d97706' }}>
                          Expiring Soon ({expiringSoonBatches.length})
                        </h4>

                        {expiringSoonBatches.map((batch) => (
                          <div
                            key={batch._id}
                            style={{
                              padding: '10px 0',
                              borderBottom: '1px solid #eee'
                            }}
                          >
                            <strong>
                              {batch.product?.name || 'Unknown Product'}
                            </strong>
                            <p style={{ margin: '5px 0' }}>
                              Batch: {batch.batchNumber}
                            </p>
                            <p style={{ margin: '5px 0' }}>
                              Expires on: {formatDate(batch.expiryDate)}
                            </p>
                            <span style={{
                              color: '#d97706',
                              fontWeight: '600',
                              fontSize: '13px'
                            }}>
                              Expiring Soon
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* Low Stock Alerts */}
              <div className="panel alerts-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Low Stock Alerts</h3>
                    <p>Products below their minimum stock level</p>
                  </div>
                </div>

                {lowStockLoading ? (
                  <p>Loading low-stock information...</p>
                ) : lowStockError ? (
                  <p>{lowStockError}</p>
                ) : lowStockProducts.length === 0 ? (
                  <p>All products have sufficient stock.</p>
                ) : (
                  lowStockProducts.map((product) => (
                    <div
                      key={product._id}
                      style={{
                        padding: '12px 0',
                        borderBottom: '1px solid #eee'
                      }}
                    >
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        gap: '10px'
                      }}>
                        <strong>{product.name}</strong>
                        <span style={{
                          color: '#dc2626',
                          fontWeight: '600',
                          fontSize: '13px'
                        }}>
                          Low Stock
                        </span>
                      </div>

                      <p style={{ margin: '6px 0' }}>
                        SKU: {product.sku}
                      </p>
                      <p style={{ margin: '6px 0' }}>
                        Available: {product.availableStock} {product.unit}
                      </p>
                      <p style={{ margin: '6px 0' }}>
                        Minimum Required: {product.minimumStock} {product.unit}
                      </p>
                      <p style={{
                        margin: '6px 0',
                        color: '#dc2626',
                        fontWeight: '600'
                      }}>
                        Restock Required: {product.shortage} {product.unit}
                      </p>
                    </div>
                  ))
                )}
              </div>

            </section>
          </>
        )}

        {/* Products */}
        {activePage === 'Products' && (
          <>
            <section className="dashboard-heading">
              <div>
                <h1>Product Management</h1>
                <p>View and manage the products registered in FreshChain.</p>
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
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Products</span>
                  <span className="stat-icon">📦</span>
                </div>
                <h2>{products.length}</h2>
                <p>Products registered</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Categories</span>
                  <span className="stat-icon">▦</span>
                </div>
                <h2>{new Set(products.map((product) => product.category).filter(Boolean)).size}</h2>
                <p>Distinct product categories</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Low Stock Items</span>
                  <span className="stat-icon">⚠️</span>
                </div>
                <h2>{lowStockProducts.length}</h2>
                <p>Products requiring restocking</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Inventory Batches</span>
                  <span className="stat-icon">▣</span>
                </div>
                <h2>{batches.length}</h2>
                <p>Batches linked to products</p>
              </div>
            </section>

            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>All Products</h3>
                  <p>Product details stored in your database</p>
                </div>

                <button
                  className="text-button"
                  onClick={() => {
                    fetchProducts();
                    fetchLowStockProducts();
                  }}
                  disabled={loading}
                >
                  Refresh ↻
                </button>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                  margin: '20px 0'
                }}
              >
                <input
                  type="text"
                  placeholder="Search product, SKU or category..."
                  value={productSearch}
                  onChange={(event) => setProductSearch(event.target.value)}
                />

                <select
                  value={productCategoryFilter}
                  onChange={(event) => setProductCategoryFilter(event.target.value)}
                >
                  <option value="all">All Categories</option>
                  {[...new Set(products.map((product) => product.category).filter(Boolean))].map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <button
                  type="button"
                  className="text-button"
                  onClick={() => {
                    setProductSearch('');
                    setProductCategoryFilter('all');
                  }}
                >
                  Clear Filters
                </button>

                <span style={{ marginLeft: '15px', color: '#777' }}>
                  Showing {filteredProducts.length} of {products.length} products
                </span>
              </div>

              {loading ? (
                <p>Loading products...</p>
              ) : error ? (
                <p>{error}</p>
              ) : filteredProducts.length === 0 ? (
                <p>No matching products found. Add a product to get started.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Product Name</th>
                        <th>Category</th>
                        <th>SKU</th>
                        <th>Unit</th>
                        <th>Minimum Stock</th>
                        <th>Description</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredProducts.map((product) => (
                        <tr key={product._id}>
                          <td><strong>{product.name}</strong></td>
                          <td>{product.category || 'N/A'}</td>
                          <td>{product.sku || 'N/A'}</td>
                          <td>{product.unit || 'N/A'}</td>
                          <td>{product.minimumStock ?? 0}</td>
                          <td>{product.description || '—'}</td>
                          <td>
                            <button
                              type="button"
                              className="text-button"
                              onClick={() => handleEditProduct(product)}
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              className="text-button"
                              style={{ color: '#dc2626', marginLeft: '10px' }}
                              onClick={() => handleDeleteProduct(product)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {/* Inventory Batches */}
        {activePage === 'Inventory Batches' && (
          <>
            <section className="dashboard-heading">
              <div>
                <h1>Inventory Batches</h1>
                <p>Manage stock quantities, suppliers and expiry dates.</p>
              </div>

              <button
                className="primary-button"
                onClick={() => {
                  setBatchFormError('');
                  setShowBatchForm(true);
                }}
              >
                + Add Batch
              </button>
            </section>

            {/* Inventory Statistics */}
            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Batches</span>
                  <span className="stat-icon">📦</span>
                </div>
                <h2>{batches.length}</h2>
                <p>Registered inventory batches</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Quantity</span>
                  <span className="stat-icon">📊</span>
                </div>
                <h2>{totalStock}</h2>
                <p>Units across all batches</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Expired Batches</span>
                  <span className="stat-icon">⚠️</span>
                </div>
                <h2>{expiredBatches.length}</h2>
                <p>Past their expiry date</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Expiring Soon</span>
                  <span className="stat-icon">⏳</span>
                </div>
                <h2>{expiringSoon}</h2>
                <p>Within the next 7 days</p>
              </div>
            </section>

            {/* All Inventory Batches */}
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>All Inventory Batches</h3>
                  <p>Batch information from the database</p>
                </div>

                <button
                  className="text-button"
                  onClick={() => {
                    fetchBatches();
                    fetchLowStockProducts();
                  }}
                  disabled={batchLoading}
                >
                  Refresh ↻
                </button>
              </div>

              {/* Search and Filters */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                  margin: '20px 0'
                }}
              >
                <input
                  type="text"
                  placeholder="Search product, SKU or batch..."
                  value={batchSearch}
                  onChange={(event) => setBatchSearch(event.target.value)}
                />

                <select
                  value={batchStatusFilter}
                  onChange={(event) =>
                    setBatchStatusFilter(event.target.value)
                  }
                >
                  <option value="all">All Expiry Statuses</option>
                  <option value="Fresh">Fresh</option>
                  <option value="Expiring Soon">Expiring Soon</option>
                  <option value="Expired">Expired</option>
                </select>

                <select
                  value={batchCategoryFilter}
                  onChange={(event) =>
                    setBatchCategoryFilter(event.target.value)
                  }
                >
                  <option value="all">All Categories</option>

                  {[...new Set(
                    batches
                      .map((batch) => batch.product?.category)
                      .filter(Boolean)
                  )].map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              {/* Filter Results */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '15px',
                  marginBottom: '15px'
                }}
              >
                <button
                  type="button"
                  className="text-button"
                  onClick={clearBatchFilters}
                >
                  Clear Filters
                </button>

                <span style={{ color: '#777' }}>
                  Showing {filteredBatches.length} of {batches.length} batches
                </span>
              </div>

              {batchLoading ? (
                <p>Loading inventory batches...</p>
              ) : batchError ? (
                <p>{batchError}</p>
              ) : filteredBatches.length === 0 ? (
                <p>No matching inventory batches found.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Product</th>
                        <th>Batch Number</th>
                        <th>Quantity</th>
                        <th>Manufacturing Date</th>
                        <th>Expiry Date</th>
                        <th>Supplier</th>
                        <th>Purchase Price</th>
                        <th>Status</th>
                        <th>Actions</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredBatches.map((batch) => (
                        <tr key={batch._id}>
                          <td>
                            <strong>
                              {batch.product?.name || 'Unknown Product'}
                            </strong>
                            <br />
                            <small>{batch.product?.sku || 'N/A'}</small>
                          </td>

                          <td>{batch.batchNumber}</td>
                          <td>{batch.quantity}</td>
                          <td>{formatDate(batch.manufacturingDate)}</td>
                          <td>{formatDate(batch.expiryDate)}</td>
                          <td>{batch.supplier || 'N/A'}</td>
                          <td>
                            ₹{Number(batch.purchasePrice).toFixed(2)}
                          </td>
                          <td>{getExpiryStatus(batch.expiryDate)}</td>

                          <td>
                            <button
                              type="button"
                              className="text-button"
                              onClick={() => handleEditBatchClick(batch)}
                            >
                              Edit
                            </button>

                            <button
                              type="button"
                              className="text-button"
                              style={{
                                color: '#dc2626',
                                marginLeft: '10px'
                              }}
                              onClick={() =>
                                handleDeleteBatch(batch._id, batch.batchNumber)
                              }
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {/* Expiry Tracking */}
        {activePage === 'Expiry Tracking' && (
          <>
            <section className="dashboard-heading">
              <div>
                <h1>Expiry Tracking</h1>
                <p>Monitor product batches and identify items that need attention.</p>
              </div>
              <button
                type="button"
                className="primary-button"
                onClick={fetchBatches}
                disabled={batchLoading}
              >
                {batchLoading ? 'Refreshing...' : 'Refresh ↻'}
              </button>
            </section>

            <section className="stats-grid expiry-stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Fresh</span>
                  <span className="stat-icon">✓</span>
                </div>
                <h2>{batches.filter((batch) => getExpiryStatus(batch.expiryDate) === 'Fresh').length}</h2>
                <p>More than 7 days remaining</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Expiring Soon</span>
                  <span className="stat-icon">⏳</span>
                </div>
                <h2>{expiringSoonBatches.length}</h2>
                <p>Within the next 7 days</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Expired</span>
                  <span className="stat-icon">!</span>
                </div>
                <h2>{expiredBatches.length}</h2>
                <p>Past their expiry date</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Batches</span>
                  <span className="stat-icon">📦</span>
                </div>
                <h2>{batches.length}</h2>
                <p>All tracked batches</p>
              </div>
            </section>

            <section className="panel expiry-panel">
              <div className="panel-heading">
                <div>
                  <h3>Batch Expiry Details</h3>
                  <p>Search and filter batches by their current expiry status.</p>
                </div>
              </div>

              <div className="expiry-filters">
                <input
                  type="text"
                  placeholder="Search product, SKU or batch number..."
                  value={expirySearch}
                  onChange={(event) => setExpirySearch(event.target.value)}
                  aria-label="Search expiry batches"
                />
                <select
                  value={expiryStatusFilter}
                  onChange={(event) => setExpiryStatusFilter(event.target.value)}
                  aria-label="Filter by expiry status"
                >
                  <option value="all">All Statuses</option>
                  <option value="Fresh">Fresh</option>
                  <option value="Expiring Soon">Expiring Soon</option>
                  <option value="Expired">Expired</option>
                </select>
                <button type="button" className="text-button" onClick={clearExpiryFilters}>
                  Clear Filters
                </button>
              </div>

              <div className="expiry-results-count">
                Showing {filteredExpiryBatches.length} of {batches.length} batches
              </div>

              {batchLoading ? (
                <p>Loading expiry information...</p>
              ) : batchError ? (
                <p className="form-error">{batchError}</p>
              ) : filteredExpiryBatches.length === 0 ? (
                <p className="expiry-empty">No matching batches found. Try changing your search or status filter.</p>
              ) : (
                <div className="table-wrapper">
                  <table className="expiry-table">
                    <thead>
                      <tr>
                        <th>Product Name</th>
                        <th>Batch Number</th>
                        <th>Quantity</th>
                        <th>Expiry Date</th>
                        <th>Days Remaining</th>
                        <th>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredExpiryBatches
                        .slice()
                        .sort((a, b) => new Date(a.expiryDate) - new Date(b.expiryDate))
                        .map((batch) => {
                          const status = getExpiryStatus(batch.expiryDate);
                          const expiry = new Date(batch.expiryDate);
                          expiry.setHours(0, 0, 0, 0);
                          const daysRemaining = Math.ceil((expiry - today) / (1000 * 60 * 60 * 24));

                          return (
                            <tr key={batch._id}>
                              <td>
                                <strong>{batch.product?.name || 'Unknown Product'}</strong>
                                <small className="expiry-sku">{batch.product?.sku || 'No SKU'}</small>
                              </td>
                              <td>{batch.batchNumber || 'N/A'}</td>
                              <td>{batch.quantity} {batch.product?.unit || ''}</td>
                              <td>{formatDate(batch.expiryDate)}</td>
                              <td>
                                {status === 'Expired'
                                  ? `${Math.abs(daysRemaining)} day(s) ago`
                                  : daysRemaining === 0
                                    ? 'Today'
                                    : `${daysRemaining} day(s)`}
                              </td>
                              <td>
                                <span className={`status expiry-status ${status === 'Fresh' ? 'good' : status === 'Expiring Soon' ? 'expiring-soon' : 'expired-status'}`}>
                                  {status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}

        {/* Stock Movements */}
        {activePage === 'Stock Movements' && (
          <>
            <section className="dashboard-heading">
              <div>
                <h1>Stock Movement Tracking</h1>
                <p>Record and monitor all inventory stock changes.</p>
              </div>

              <button
                className="primary-button"
                onClick={handleOpenMovementForm}
              >
                + Record Movement
              </button>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <span>Total Movements</span>
                  <span className="stat-icon">⇄</span>
                </div>
                <h2>{movements.length}</h2>
                <p>Recorded stock transactions</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Stock In</span>
                  <span className="stat-icon">📥</span>
                </div>
                <h2>
                  {movements.filter(
                    (movement) => movement.movementType === 'stock-in'
                  ).length}
                </h2>
                <p>Stock additions</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Stock Out</span>
                  <span className="stat-icon">📤</span>
                </div>
                <h2>
                  {movements.filter(
                    (movement) => movement.movementType === 'stock-out'
                  ).length}
                </h2>
                <p>Stock removals</p>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <span>Adjustments</span>
                  <span className="stat-icon">⚙️</span>
                </div>
                <h2>
                  {movements.filter(
                    (movement) => movement.movementType === 'adjustment'
                  ).length}
                </h2>
                <p>Stock corrections</p>
              </div>
            </section>

            {/* Stock Movement History */}
            <section className="panel">
              <div className="panel-heading">
                <div>
                  <h3>Stock Movement History</h3>
                  <p>Complete record of inventory transactions</p>
                </div>

                <button
                  className="text-button"
                  onClick={fetchMovements}
                  disabled={movementLoading}
                >
                  Refresh ↻
                </button>
              </div>

              {/* Search and filters */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
                  gap: '12px',
                  margin: '20px 0'
                }}
              >
                <input
                  type="text"
                  placeholder="Search product, SKU or batch..."
                  value={movementSearch}
                  onChange={(event) => setMovementSearch(event.target.value)}
                />

                <select
                  value={movementTypeFilter}
                  onChange={(event) =>
                    setMovementTypeFilter(event.target.value)
                  }
                >
                  <option value="all">All Movement Types</option>
                  <option value="stock-in">Stock In</option>
                  <option value="stock-out">Stock Out</option>
                  <option value="adjustment">Adjustment</option>
                </select>

                <input
                  type="date"
                  value={movementStartDate}
                  onChange={(event) =>
                    setMovementStartDate(event.target.value)
                  }
                  aria-label="Start date"
                />

                <input
                  type="date"
                  value={movementEndDate}
                  min={movementStartDate || undefined}
                  onChange={(event) =>
                    setMovementEndDate(event.target.value)
                  }
                  aria-label="End date"
                />
              </div>

              <div style={{ marginBottom: '15px' }}>
                <button
                  type="button"
                  className="text-button"
                  onClick={clearMovementFilters}
                >
                  Clear Filters
                </button>

                <span style={{
                  marginLeft: '15px',
                  color: '#777'
                }}>
                  Showing {filteredMovements.length} of {movements.length} movements
                </span>
              </div>

              {movementLoading ? (
                <p>Loading stock movements...</p>
              ) : movementError ? (
                <p>{movementError}</p>
              ) : filteredMovements.length === 0 ? (
                <p>No matching stock movements found.</p>
              ) : (
                <div className="table-wrapper">
                  <table>
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Product</th>
                        <th>Batch Number</th>
                        <th>Movement Type</th>
                        <th>Quantity</th>
                        <th>Reason</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredMovements.map((movement) => (
                        <tr key={movement._id}>
                          <td>{formatDate(movement.movementDate)}</td>
                          <td>
                            <strong>
                              {movement.product?.name || 'Unknown Product'}
                            </strong>
                            <br />
                            <small>{movement.product?.sku || 'N/A'}</small>
                          </td>
                          <td>
                            {movement.batch?.batchNumber || 'N/A'}
                          </td>
                          <td>{getMovementLabel(movement)}</td>
                          <td>{movement.quantity}</td>
                          <td>
                            {movement.reason || 'No reason provided'}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </section>
          </>
        )}
      </main>

      {/* Add Product Modal */}
      {showForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <div>
                <h2>{editingProductId ? 'Edit Product' : 'Add New Product'}</h2>
                <p>{editingProductId ? 'Update the product details below.' : 'Enter the product details below.'}</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={resetProductForm}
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
                  min="0"
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="3"
                />
              </div>

              {formError && <p className="form-error">{formError}</p>}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={resetProductForm}
                  disabled={saving}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={saving}
                >
                  {saving ? (editingProductId ? 'Updating...' : 'Saving...') : (editingProductId ? 'Update Product' : 'Save Product')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Batch Modal */}
      {showBatchForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <div>
                <h2>Add Inventory Batch</h2>
                <p>Enter the new stock batch details.</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowBatchForm(false)}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddBatch}>
              <div className="form-group">
                <label>Select Product</label>
                <select
                  name="product"
                  value={batchFormData.product}
                  onChange={handleBatchInputChange}
                  required
                >
                  <option value="">Choose a product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name} ({product.sku})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Batch Number</label>
                <input
                  type="text"
                  name="batchNumber"
                  value={batchFormData.batchNumber}
                  onChange={handleBatchInputChange}
                  placeholder="e.g. MILK002"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={batchFormData.quantity}
                    onChange={handleBatchInputChange}
                    min="0"
                    step="any"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Purchase Price (₹)</label>
                  <input
                    type="number"
                    name="purchasePrice"
                    value={batchFormData.purchasePrice}
                    onChange={handleBatchInputChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Manufacturing Date</label>
                  <input
                    type="date"
                    name="manufacturingDate"
                    value={batchFormData.manufacturingDate}
                    onChange={handleBatchInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={batchFormData.expiryDate}
                    onChange={handleBatchInputChange}
                    min={batchFormData.manufacturingDate || undefined}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  value={batchFormData.supplier}
                  onChange={handleBatchInputChange}
                  placeholder="Enter supplier name"
                />
              </div>

              {batchFormError && (
                <p className="form-error">{batchFormError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowBatchForm(false)}
                  disabled={savingBatch}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={savingBatch}
                >
                  {savingBatch ? 'Saving...' : 'Save Batch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Batch Modal */}
      {showEditBatchForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <div>
                <h2>Edit Inventory Batch</h2>
                <p>Update the selected batch details.</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowEditBatchForm(false)}
                disabled={savingEditBatch}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleUpdateBatch}>
              <div className="form-group">
                <label>Select Product</label>
                <select
                  name="product"
                  value={editBatchData.product}
                  onChange={handleEditBatchInputChange}
                  required
                >
                  <option value="">Choose a product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name} ({product.sku})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Batch Number</label>
                <input
                  type="text"
                  name="batchNumber"
                  value={editBatchData.batchNumber}
                  onChange={handleEditBatchInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Quantity</label>
                  <input
                    type="number"
                    name="quantity"
                    value={editBatchData.quantity}
                    onChange={handleEditBatchInputChange}
                    min="0"
                    step="any"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Purchase Price (₹)</label>
                  <input
                    type="number"
                    name="purchasePrice"
                    value={editBatchData.purchasePrice}
                    onChange={handleEditBatchInputChange}
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Manufacturing Date</label>
                  <input
                    type="date"
                    name="manufacturingDate"
                    value={editBatchData.manufacturingDate}
                    onChange={handleEditBatchInputChange}
                  />
                </div>

                <div className="form-group">
                  <label>Expiry Date</label>
                  <input
                    type="date"
                    name="expiryDate"
                    value={editBatchData.expiryDate}
                    onChange={handleEditBatchInputChange}
                    min={editBatchData.manufacturingDate || undefined}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Supplier</label>
                <input
                  type="text"
                  name="supplier"
                  value={editBatchData.supplier}
                  onChange={handleEditBatchInputChange}
                />
              </div>

              {editBatchError && (
                <p className="form-error">{editBatchError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowEditBatchForm(false)}
                  disabled={savingEditBatch}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={savingEditBatch}
                >
                  {savingEditBatch ? 'Updating...' : 'Update Batch'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Stock Movement Modal */}
      {showMovementForm && (
        <div className="modal-overlay">
          <div className="product-modal">
            <div className="modal-heading">
              <div>
                <h2>Record Stock Movement</h2>
                <p>Enter the details of the stock transaction.</p>
              </div>

              <button
                type="button"
                className="close-button"
                onClick={() => setShowMovementForm(false)}
                disabled={savingMovement}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleAddMovement}>
              <div className="form-group">
                <label>Movement Type</label>
                <select
                  name="movementType"
                  value={movementFormData.movementType}
                  onChange={handleMovementInputChange}
                  required
                >
                  <option value="stock-in">Stock In</option>
                  <option value="stock-out">Stock Out</option>
                  <option value="adjustment">Stock Adjustment</option>
                </select>
              </div>

              <div className="form-group">
                <label>Select Product</label>
                <select
                  name="product"
                  value={movementFormData.product}
                  onChange={handleMovementInputChange}
                  required
                >
                  <option value="">Choose a product</option>
                  {products.map((product) => (
                    <option key={product._id} value={product._id}>
                      {product.name} ({product.sku})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label>Select Batch</label>
                <select
                  name="batch"
                  value={movementFormData.batch}
                  onChange={handleMovementInputChange}
                  required
                  disabled={!movementFormData.product}
                >
                  <option value="">Choose a batch</option>
                  {selectedProductBatches.map((batch) => (
                    <option key={batch._id} value={batch._id}>
                      {batch.batchNumber} — Available: {batch.quantity}
                    </option>
                  ))}
                </select>

                {movementFormData.product &&
                  selectedProductBatches.length === 0 && (
                    <p className="form-error">
                      No batches available for this product. Add a batch first.
                    </p>
                  )}
              </div>

              {movementFormData.movementType === 'adjustment' && (
                <div className="form-group">
                  <label>Adjustment Direction</label>
                  <select
                    name="adjustmentDirection"
                    value={movementFormData.adjustmentDirection}
                    onChange={handleMovementInputChange}
                    required
                  >
                    <option value="increase">Increase Stock</option>
                    <option value="decrease">Decrease Stock</option>
                  </select>
                </div>
              )}

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  value={movementFormData.quantity}
                  onChange={handleMovementInputChange}
                  min="0.01"
                  step="any"
                  placeholder="Enter quantity"
                  required
                />
              </div>

              <div className="form-group">
                <label>Reason</label>
                <textarea
                  name="reason"
                  value={movementFormData.reason}
                  onChange={handleMovementInputChange}
                  rows="3"
                  placeholder="Enter reason for stock movement"
                />
              </div>

              {movementFormError && (
                <p className="form-error">{movementFormError}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={() => setShowMovementForm(false)}
                  disabled={savingMovement}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={
                    savingMovement ||
                    selectedProductBatches.length === 0
                  }
                >
                  {savingMovement ? 'Saving...' : 'Record Movement'}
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
