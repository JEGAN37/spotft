import { useState, useMemo } from 'react';
import Filters from './components/Filters';
import Actions from './components/Actions';
import DataTable from './components/DataTable';
import SummaryMetrics from './components/SummaryMetrics';

import './index.css';


const INITIAL_DATA = [
  { _id: '1', name: 'Alex Rivera', department: 'Engineering', salary: 145000, experience: 6, bonus: 12000, role: 'Senior Frontend Dev' },
  { _id: '2', name: 'Jordan Lee', department: 'Product', salary: 135000, experience: 4, bonus: 8500, role: 'Product Manager' },
  { _id: '3', name: 'Casey Chen', department: 'Data Science', salary: 155000, experience: 7, bonus: 15000, role: 'Lead Data Scientist' },
  { _id: '4', name: 'Sam Taylor', department: 'Engineering', salary: 110000, experience: 3, bonus: 5000, role: 'Backend Developer' },
  { _id: '5', name: 'Morgan Reese', department: 'Design', salary: 95000, experience: 4, bonus: 4000, role: 'UI/UX Designer' },
  { _id: '6', name: 'Jamie Wilson', department: 'Marketing', salary: 88000, experience: 5, bonus: 6000, role: 'Growth Marketer' },
  { _id: '7', name: 'Riley Davis', department: 'Customer Success', salary: 72000, experience: 2, bonus: 2500, role: 'CSm' },
  { _id: '8', name: 'Quinn Campbell', department: 'Engineering', salary: 165000, experience: 9, bonus: 22000, role: 'Staff Engineer' },
  { _id: '9', name: 'Avery Martinez', department: 'Sales', salary: 90000, experience: 3, bonus: 45000, role: 'Account Executive' },
  { _id: '10', name: 'Drew Anderson', department: 'HR', salary: 85000, experience: 5, bonus: 4000, role: 'People Ops Specialist' },
  { _id: '11', name: 'Taylor Kim', department: 'Engineering', salary: 125000, experience: 4, bonus: 8000, role: 'Full Stack Dev' },
  { _id: '12', name: 'Pat Kelly', department: 'Finance', salary: 115000, experience: 6, bonus: 9000, role: 'Financial Analyst' }
];

function App() {
  const [employees, setEmployees] = useState(INITIAL_DATA);

  
  const [filters, setFilters] = useState({
    department: 'All',
    salaryOperator: 'greater',
    salaryValue: '',
    search: ''
  });


  const [appliedFilters, setAppliedFilters] = useState(filters);


  const [sortConfig, setSortConfig] = useState(null);


  const displayedEmployees = useMemo(() => {
    let result = [...employees];

    if (appliedFilters.department !== 'All') {
      result = result.filter(emp => emp.department === appliedFilters.department);
    }

    if (appliedFilters.salaryValue) {
      const salaryVal = Number(appliedFilters.salaryValue);
      if (appliedFilters.salaryOperator === 'greater') {
        result = result.filter(emp => emp.salary > salaryVal);
      } else {
        result = result.filter(emp => emp.salary < salaryVal);
      }
    }

    if (appliedFilters.search) {
      result = result.filter(emp =>
        emp.name.toLowerCase().includes(appliedFilters.search.toLowerCase()) ||
        emp.role?.toLowerCase().includes(appliedFilters.search.toLowerCase())
      );
    }


    if (sortConfig) {
      result.sort((a, b) => {
        if (a[sortConfig.key] < b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? -1 : 1;
        }
        if (a[sortConfig.key] > b[sortConfig.key]) {
          return sortConfig.direction === 'asc' ? 1 : -1;
        }
        return 0;
      });
    }

    return result;
  }, [employees, appliedFilters, sortConfig]);


  const applyFilters = () => {
    setAppliedFilters(filters);
  };

  const sortAscending = () => {
    setSortConfig({ key: 'salary', direction: 'asc' });
  };

  const sortDescending = () => {
    setSortConfig({ key: 'salary', direction: 'desc' });
  };

  const calculateBonus = () => {
    setEmployees(prevEmployees => prevEmployees.map(emp => ({
      ...emp,
      bonus: emp.experience >= 5 ? emp.salary * 0.15 : emp.salary * 0.08
    })));
  };

  return (
    <div className="single-page-dashboard">
      <header className="dashboard-header-bar">
        <div className="header-content">
          <div className="brand-section">
            <div className="brand-logo-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" width="20" height="20">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h1 className="brand-title">Spotlight <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>Analytics</span></h1>
            </div>
          </div>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="dashboard-grid-layout">
          <div className="grid-column-main">
            <SummaryMetrics employees={displayedEmployees} />

            <div className="section">
              <div className="section-header">
                <h2 className="section-title">
                  <svg className="section-title-icon" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  Employee Performance Data
                </h2>
              </div>
              <DataTable employees={displayedEmployees} />
            </div>
          </div>

          <div className="grid-column-sidebar">
            <div className="sidebar-stack">
              <div className="section">
                <div className="section-header">
                  <h3 className="section-title">Filters</h3>
                </div>
                <div className="section-body">
                  <Filters
                    filters={filters}
                    setFilters={setFilters}
                    applyFilters={applyFilters}
                  />
                </div>
              </div>

              <div className="section">
                <div className="section-header">
                  <h3 className="section-title">Quick Actions</h3>
                </div>
                <div className="section-body">
                  <Actions
                    sortAscending={sortAscending}
                    sortDescending={sortDescending}
                    calculateBonus={calculateBonus}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
