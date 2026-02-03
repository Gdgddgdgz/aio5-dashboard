import React from 'react';

const DemandForecast = () => {
    const data = [
        { month: 'Aug', value: 300, label: 'Normal' },
        { month: 'Sep', value: 320, label: 'Normal' },
        { month: 'Oct', value: 850, label: 'Festival Spike', highlight: true },
        { month: 'Nov', value: 400, label: 'Recovery' }
    ];

    const maxVal = Math.max(...data.map(d => d.value));

    return (
        <div className="card full-width">
            <h2 className="card-title">AI Demand Forecast</h2>
            <p className="subtitle">Projected sales volume for next 4 months</p>

            <div className="chart-container">
                {data.map((item, index) => (
                    <div key={index} className="chart-item">
                        <div className="bar-wrapper">
                            <div
                                className={`bar ${item.highlight ? 'highlight-bar' : ''}`}
                                style={{ height: `${(item.value / maxVal) * 150}px` }}
                            >
                                {item.highlight && <span className="spike-label">🔥 Spike</span>}
                                <span className="bar-value">{item.value}</span>
                            </div>
                        </div>
                        <span className="month-label">{item.month}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DemandForecast;
