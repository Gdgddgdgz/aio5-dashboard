import React from 'react';

const VendorCard = () => {
    const vendor = {
        name: "TechComponents Intl.",
        reliability: 98,
        avgDelivery: "2 Days"
    };

    const cleanButton = {
        backgroundColor: '#10b981',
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
            <h2 className="card-title">Vendor Recommendation</h2>
            <div className="vendor-info">
                <div className="vendor-header">
                    <div className="avatar">TC</div>
                    <h3 className="vendor-name">{vendor.name}</h3>
                </div>

                <div className="stats-grid">
                    <div className="stat">
                        <span className="stat-label">Reliability</span>
                        <span className="stat-value highlight">{vendor.reliability}%</span>
                    </div>
                    <div className="stat">
                        <span className="stat-label">Avg. Delivery</span>
                        <span className="stat-value">{vendor.avgDelivery}</span>
                    </div>
                </div>

                <button
                    style={cleanButton}
                    onClick={() => alert('Vendor notified about potential large order!')}
                >
                    Notify Vendor
                </button>
            </div>
        </div>
    );
};

export default VendorCard;
