'use client';
import { useState } from 'react';

export default function Home() {
  const [items, setItems] = useState([{ name: '', price: '' }]);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);


  const handleAddItem = () => {
    setItems([...items, { name: '', price: '' }]);
  };


  const handleChange = (index, field, value) => {
    const updatedItems = [...items];
    updatedItems[index][field] = value;
    setItems(updatedItems);
  };


  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult(null);

    try {
      const response = await fetch('/api/calculate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(items),
      });

      const data = await response.json();
      if (response.ok) {
        setResult(data);
      } else {
        alert(data.error || 'Something went wrong');
      }
    } catch (err) {
      alert('Network error! Could not connect to the API.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main style={{ maxWidth: '550px', margin: '60px auto', padding: '25px', fontFamily: 'system-ui, sans-serif', border: '1px solid #e5e7eb', borderRadius: '10px', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '25px', color: '#1f2937' }}>Billing Calculator</h2>

      <form onSubmit={handleSubmit}>
        {items.map((item, index) => (
          <div key={index} style={{ display: 'flex', gap: '12px', marginBottom: '12px' }}>
            <input
              type="text"
              placeholder="Item Name (e.g. Laptop)"
              value={item.name}
              onChange={(e) => handleChange(index, 'name', e.target.value)}
              required
              style={{ flex: 1, padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px' }}
            />
            <input
              type="number"
              placeholder="Price"
              value={item.price}
              onChange={(e) => handleChange(index, 'price', e.target.value)}
              required
              style={{ width: '120px', padding: '10px', border: '1px solid #d1d5db', borderRadius: '6px' }}
            />
          </div>
        ))}

        <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
          <button
            type="button"
            onClick={handleAddItem}
            style={{ padding: '10px 15px', background: '#041333ff', border: '1px solid #d1d5db', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
          >
            + Add Item
          </button>

          <button
            type="submit"
            disabled={loading}
            style={{ flex: 1, padding: '10px', background: '#2563eb', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer', fontWeight: '500' }}
          >
            {loading ? 'Calculating...' : 'Calculate Total'}
          </button>
        </div>
      </form>
      {result && (
        <div style={{ marginTop: '25px', padding: '20px', background: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '8px' }}>
          <h4 style={{ margin: '0 0 10px 0', color: '#166534' }}>Calculation Result:</h4>
          <p style={{ margin: '5px 0', color: '#374151' }}><strong>Total Cost:</strong> ${result.totalSum}</p>
          <p style={{ margin: '5px 0', color: '#374151' }}><strong>Most Expensive Item:</strong> {result.mostExpensiveItem.name} (${result.mostExpensiveItem.price})</p>
        </div>
      )}
    </main>
  );
}