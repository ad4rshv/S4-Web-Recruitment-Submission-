
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [formData, setFormData] = useState({
    item_name: '',
    description: '',
    category: '',
    location: '',
    status: 'Lost'
  });

  // Fetch all items from backend
  const fetchItems = async () => {
    try {
      const response = await fetch('http://localhost:5000/items');

      if (!response.ok) {
        throw new Error('Failed to fetch items');
      }

      const data = await response.json();
      setItems(data);

    } catch (error) {
      console.error(error);
      alert('Could not load items.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Search and filter items
  const filteredItems = items.filter(item => {
    const matchesSearch =
      item.item_name.toLowerCase().includes(search.toLowerCase()) ||
      (item.category || '').toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === 'All' || item.status === filter;

    return matchesSearch && matchesFilter;
  });

  // Reset form
  const resetForm = () => {
    setFormData({
      item_name: '',
      description: '',
      category: '',
      location: '',
      status: 'Lost'
    });

    setEditingId(null);
    setShowForm(false);
  };

  // Open form for a new item
  const handleNewItem = () => {
    resetForm();
    setShowForm(true);
  };

  // Submit new item or update existing item
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const isEditing = editingId !== null;

      const response = await fetch(
        isEditing
          ? `http://localhost:5000/items/${editingId}`
          : 'http://localhost:5000/items',
        {
          method: isEditing ? 'PUT' : 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(formData)
        }
      );

      if (!response.ok) {
        throw new Error('Operation failed');
      }

      const updatedItem = await response.json();

      if (isEditing) {
        setItems(previous =>
          previous.map(item =>
            item.id === editingId ? updatedItem : item
          )
        );
      } else {
        setItems(previous => [updatedItem, ...previous]);
      }

      resetForm();

      alert(isEditing ? 'Item updated!' : 'Item reported!');

    } catch (error) {
      console.error(error);
      alert('Something went wrong.');
    }
  };

  // Load item details into form for editing
  const handleEdit = (item) => {
    setFormData({
      item_name: item.item_name,
      description: item.description || '',
      category: item.category || '',
      location: item.location || '',
      status: item.status
    });

    setEditingId(item.id);
    setShowForm(true);
  };

  // Delete an item
  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this item?'
    );

    if (!confirmed) return;

    try {
      const response = await fetch(
        `http://localhost:5000/items/${id}`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        throw new Error('Delete failed');
      }

      setItems(previous =>
        previous.filter(item => item.id !== id)
      );

      alert('Item deleted successfully!');

    } catch (error) {
      console.error(error);
      alert('Could not delete item.');
    }
  };

  return (
    <div className="app">

      <header className="navbar">
        <h2>FindIt.</h2>
        <span>Campus Lost & Found</span>
      </header>

      <main className="container">

        <section className="hero">
          <p className="eyebrow">CAMPUS COMMUNITY</p>
          <h1>Lost something? Find it here.</h1>
          <p>
            Helping students reconnect with their lost belongings.
          </p>
        </section>

        {/* Search, filter and report button */}
        <section className="controls">

          <button onClick={handleNewItem}>
            + Report Item
          </button>

          <input
            type="text"
            placeholder="Search items or categories..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />

          <select
            value={filter}
            onChange={e => setFilter(e.target.value)}
          >
            <option value="All">All Items</option>
            <option value="Lost">Lost</option>
            <option value="Found">Found</option>
          </select>

        </section>

        {/* Report and edit form */}
        {showForm && (
          <form className="report-form" onSubmit={handleSubmit}>

            <h2>
              {editingId ? 'Edit Item' : 'Report an Item'}
            </h2>

            <input
              placeholder="Item name"
              value={formData.item_name}
              onChange={e => setFormData({
                ...formData,
                item_name: e.target.value
              })}
              required
            />

            <input
              placeholder="Description"
              value={formData.description}
              onChange={e => setFormData({
                ...formData,
                description: e.target.value
              })}
            />

            <input
              placeholder="Category"
              value={formData.category}
              onChange={e => setFormData({
                ...formData,
                category: e.target.value
              })}
            />

            <input
              placeholder="Location"
              value={formData.location}
              onChange={e => setFormData({
                ...formData,
                location: e.target.value
              })}
            />

            <select
              value={formData.status}
              onChange={e => setFormData({
                ...formData,
                status: e.target.value
              })}
            >
              <option value="Lost">Lost</option>
              <option value="Found">Found</option>
            </select>

            <button type="submit">
              {editingId ? 'Save Changes' : 'Submit Report'}
            </button>

            <button
              type="button"
              onClick={resetForm}
            >
              Cancel
            </button>

          </form>
        )}

        {/* Display items */}
        <section className="items-section">

          <div className="section-heading">
            <h2>Recent Reports</h2>
            <span>{filteredItems.length} items</span>
          </div>

          {loading ? (
            <p>Loading items...</p>

          ) : filteredItems.length === 0 ? (
            <p>No items found.</p>

          ) : (

            <div className="item-grid">

              {filteredItems.map(item => (

                <div className="item-card" key={item.id}>

                  <span className={`status ${item.status.toLowerCase()}`}>
                    {item.status}
                  </span>

                  <h3>{item.item_name}</h3>

                  <p>{item.description}</p>

                  <div className="item-details">
                    <span>{item.category}</span>
                    <span>{item.location}</span>
                  </div>

                  {/* Edit and Delete buttons */}
                  <div className="card-actions">

                    <button onClick={() => handleEdit(item)}>
                      Edit
                    </button>

                    <button onClick={() => handleDelete(item.id)}>
                      Delete
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </section>

      </main>

    </div>
  );
}

export default App;
