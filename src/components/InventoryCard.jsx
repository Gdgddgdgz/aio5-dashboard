import React from 'react';

const InventoryCard = () => {
  const product = {
    name: "Smartphone Display Panel X5",
    currentStock: 120,
    threshold: 150,
    predictedShortage: true
  };

  const cleanButton = {
    backgroundColor: '#3b82f6',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '0.375rem',
    cursor: 'pointer',
    marginTop: '1rem',
    width: '100%',
    fontWeight: '500'
  };

  return (
    <div className="card">
      <h2 className="card-title">Inventory Status</h2>
      <div className="inventory-item">
        <h3 className="product-name">{product.name}</h3>
        <div className="stock-info">
          <span className="label">Current Stock:</span>
          <span className={`value ${product.currentStock < product.threshold ? 'warning' : ''}`}>
            {product.currentStock} units
          </span>
        </div>
        
        {product.predictedShortage && (
          <div className="alert-box">
            <span className="icon">⚠️</span>
            <span>AI Prediction: Potential shortage in 5 days due to festival demand.</span>
          </div>
        )}

        <button 
          style={cleanButton}
          onClick={() => alert('Auto-reorder sequence initiated!')}
        >
          Auto-Reorder Suggested
        </button>
      </div>
    </div>
  );
};

export default InventoryCard;
