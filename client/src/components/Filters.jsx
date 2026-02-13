import React from 'react';

function Filters({ filters, setFilters, applyFilters }) {
    const handleFilterChange = (key, value) => {
        setFilters(prev => ({ ...prev, [key]: value }));
    };

    return (
        <div className="filter-container">
            <div className="filter-group">
                <label className="filter-label">Department</label>
                <select
                    className="filter-select"
                    value={filters.department}
                    onChange={(e) => handleFilterChange('department', e.target.value)}
                >
                    <option value="All">All Departments</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Product">Product</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Sales">Sales</option>
                    <option value="Finance">Finance</option>
                    <option value="HR">HR</option>
                    <option value="Customer Success">Customer Success</option>
                    <option value="Data Science">Data Science</option>
                </select>
            </div>

            <div className="filter-group">
                <label className="filter-label">Salary Threshold</label>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <select
                        className="filter-select"
                        style={{ flex: 1 }}
                        value={filters.salaryOperator}
                        onChange={(e) => handleFilterChange('salaryOperator', e.target.value)}
                    >
                        <option value="greater">Greater than</option>
                        <option value="less">Less than</option>
                    </select>
                </div>
                <div style={{ marginTop: '0.5rem' }}>
                    <input
                        type="number"
                        className="filter-input"
                        placeholder="e.g. 100000"
                        value={filters.salaryValue}
                        onChange={(e) => handleFilterChange('salaryValue', e.target.value)}
                    />
                </div>
            </div>

            <div className="filter-group">
                <label className="filter-label">Search Employee</label>
                <input
                    type="text"
                    className="filter-input"
                    placeholder="Search by name or role..."
                    value={filters.search}
                    onChange={(e) => handleFilterChange('search', e.target.value)}
                />
            </div>

            <button className="btn btn-primary" onClick={applyFilters} style={{ marginTop: '1rem' }}>
                Apply Filters
            </button>
        </div>
    );
}

export default Filters;
