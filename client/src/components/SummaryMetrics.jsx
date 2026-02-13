import React from 'react';

function SummaryMetrics({ employees }) {
    const totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
    const avgSalary = employees.length > 0 ? totalSalary / employees.length : 0;
    const totalEmployees = employees.length;

    return (
        <div className="metrics-grid">
            <div className="metric-card">
                <div className="metric-card-header">
                    <span className="metric-card-title">Total Payroll</span>
                    <div className="metric-icon-box" style={{ background: '#eff6ff', color: '#2563eb' }}>
                        <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                    </div>
                </div>
                <div className="metric-card-value font-mono">${totalSalary.toLocaleString()}</div>
                <div className="metric-trend trend-up">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9.5V2.5M6 2.5L2.5 6M6 2.5L9.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>2.5% vs last month</span>
                </div>
            </div>

            <div className="metric-card">
                <div className="metric-card-header">
                    <span className="metric-card-title">Average Salary</span>
                    <div className="metric-icon-box" style={{ background: '#ecfdf5', color: '#059669' }}>
                        <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                    </div>
                </div>
                <div className="metric-card-value font-mono">${Math.round(avgSalary).toLocaleString()}</div>
                <div className="metric-trend trend-neutral">
                    <span>Per active employee</span>
                </div>
            </div>

            <div className="metric-card">
                <div className="metric-card-header">
                    <span className="metric-card-title">Headcount</span>
                    <div className="metric-icon-box" style={{ background: '#fff7ed', color: '#d97706' }}>
                        <svg style={{ width: '16px', height: '16px' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                        </svg>
                    </div>
                </div>
                <div className="metric-card-value font-mono">{totalEmployees}</div>
                <div className="metric-trend trend-up">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M6 9.5V2.5M6 2.5L2.5 6M6 2.5L9.5 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    <span>4 new hires</span>
                </div>
            </div>
        </div>
    );
}

export default SummaryMetrics;
