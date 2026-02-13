import React, { useState } from 'react';

function DataTable({ employees }) {
    const [currentPage, setCurrentPage] = useState(1);
    const [rowsPerPage, setRowsPerPage] = useState(5);

    const indexOfLastRow = currentPage * rowsPerPage;
    const indexOfFirstRow = indexOfLastRow - rowsPerPage;
    const currentRows = employees.slice(indexOfFirstRow, indexOfLastRow);
    const totalPages = Math.ceil(employees.length / rowsPerPage);

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= totalPages) {
            setCurrentPage(newPage);
        }
    };

    const getBadgeStyle = (dept) => {
        const styles = {
            'Engineering': { bg: '#eef2ff', color: '#4338ca', border: '#c7d2fe' },
            'Product': { bg: '#fdf2f8', color: '#be185d', border: '#fbcfe8' },
            'Design': { bg: '#f3e8ff', color: '#7e22ce', border: '#e9d5ff' },
            'Marketing': { bg: '#ffedd5', color: '#c2410c', border: '#fed7aa' },
            'Sales': { bg: '#dcfce7', color: '#15803d', border: '#bbf7d0' },
            'Finance': { bg: '#fef9c3', color: '#a16207', border: '#fde047' },
            'HR': { bg: '#e0f2fe', color: '#0369a1', border: '#bae6fd' },
            'Data Science': { bg: '#ccfbf1', color: '#0f766e', border: '#99f6e4' },
        };
        return styles[dept] || { bg: '#f1f5f9', color: '#475569', border: '#e2e8f0' };
    };

    return (
        <div style={{ width: '100%' }}>
            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th style={{ width: '25%' }}>Employee</th>
                            <th style={{ width: '20%' }}>Role</th>
                            <th style={{ width: '15%' }}>Department</th>
                            <th className="text-right" style={{ width: '15%' }}>Salary</th>
                            <th className="text-right" style={{ width: '15%' }}>Bonus</th>
                            <th className="text-center" style={{ width: '10%' }}>Exp</th>
                        </tr>
                    </thead>
                    <tbody>
                        {currentRows.length > 0 ? (
                            currentRows.map((employee) => {
                                const badge = getBadgeStyle(employee.department);
                                return (
                                    <tr key={employee._id}>
                                        <td style={{ fontWeight: 600, color: 'var(--text-main)' }}>{employee.name}</td>
                                        <td style={{ color: 'var(--text-scodary)' }}>{employee.role || '-'}</td>
                                        <td>
                                            <span style={{
                                                display: 'inline-flex',
                                                alignItems: 'center',
                                                padding: '2px 8px',
                                                borderRadius: '6px',
                                                fontSize: '0.75rem',
                                                fontWeight: 600,
                                                backgroundColor: badge.bg,
                                                color: badge.color,
                                                border: `1px solid ${badge.border}`
                                            }}>
                                                {employee.department}
                                            </span>
                                        </td>
                                        <td className="text-right font-mono" style={{ color: 'var(--text-main)' }}>
                                            ${employee.salary.toLocaleString()}
                                        </td>
                                        <td className="text-right font-mono" style={{ color: 'var(--success)' }}>
                                            {employee.bonus ? `+$${employee.bonus.toLocaleString()}` : '-'}
                                        </td>
                                        <td className="text-center">
                                            <span className="font-mono" style={{ color: 'var(--text-muted)' }}>{employee.experience}</span>
                                            <span style={{ fontSize: '0.7em', color: 'var(--text-dim)', marginLeft: '2px' }}>Y</span>
                                        </td>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <td colSpan="6" style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                                    No records found matching your filters.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            <div style={{ padding: '0.75rem 1.5rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Showing {indexOfFirstRow + 1}-{Math.min(indexOfLastRow, employees.length)} of {employees.length}
                </span>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        className="btn btn-secondary"
                        style={{ width: 'auto', padding: '4px 10px', fontSize: '0.8rem' }}
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                    >
                        Previous
                    </button>
                    <button
                        className="btn btn-secondary"
                        style={{ width: 'auto', padding: '4px 10px', fontSize: '0.8rem' }}
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                    >
                        Next
                    </button>
                </div>
            </div>
        </div>
    );
}

export default DataTable;
