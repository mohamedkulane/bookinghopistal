import React, { useState } from 'react';
import { FaFilePdf, FaFileExcel, FaPrint, FaDownload, FaFilter, FaCalendar } from 'react-icons/fa';
import { Bar, Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

const Reports = () => {
  const [reportType, setReportType] = useState('monthly');
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');

  // Sample data for reports
  const monthlyData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    datasets: [
      {
        label: 'Appointments',
        data: [65, 59, 80, 81, 56, 55, 40, 45, 60, 75, 80, 90],
        backgroundColor: 'rgba(59, 130, 246, 0.5)',
        borderColor: 'rgb(59, 130, 246)',
        borderWidth: 1,
      },
      {
        label: 'Revenue',
        data: [3250, 2950, 4000, 4050, 2800, 2750, 2000, 2250, 3000, 3750, 4000, 4500],
        backgroundColor: 'rgba(16, 185, 129, 0.5)',
        borderColor: 'rgb(16, 185, 129)',
        borderWidth: 1,
      }
    ],
  };

  const weeklyData = {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    datasets: [
      {
        label: 'Appointments',
        data: [45, 52, 48, 55],
        backgroundColor: 'rgba(139, 92, 246, 0.5)',
        borderColor: 'rgb(139, 92, 246)',
        borderWidth: 1,
      }
    ],
  };

  const doctorPerformanceData = {
    labels: ['Dr. Sarah', 'Dr. Mike', 'Dr. Lisa', 'Dr. James', 'Dr. Emily'],
    datasets: [
      {
        label: 'Appointments Completed',
        data: [120, 98, 115, 85, 105],
        backgroundColor: 'rgba(245, 158, 11, 0.5)',
        borderColor: 'rgb(245, 158, 11)',
        borderWidth: 1,
      }
    ],
  };

  const revenueTrendData = {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
    datasets: [
      {
        label: 'Revenue ($)',
        data: [3250, 2950, 4000, 4050, 2800, 2750],
        borderColor: 'rgb(16, 185, 129)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ],
  };

  const generateReport = () => {
    alert(`Generating ${reportType} report from ${startDate || 'start'} to ${endDate || 'end'}`);
  };

  const exportReport = (format) => {
    alert(`Exporting report as ${format}`);
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Reports & Analytics</h1>
        <p className="text-gray-600 mt-2">Generate and analyze system reports</p>
      </div>

      {/* Report Controls */}
      <div className="card mb-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="label">Report Type</label>
            <select
              className="input"
              value={reportType}
              onChange={(e) => setReportType(e.target.value)}
            >
              <option value="monthly">Monthly Report</option>
              <option value="weekly">Weekly Report</option>
              <option value="doctors">Doctors Performance</option>
              <option value="patients">Patients Report</option>
              <option value="revenue">Revenue Report</option>
            </select>
          </div>

          <div>
            <label className="label">Start Date</label>
            <div className="relative">
              <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                className="input pl-10"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
          </div>

          <div>
            <label className="label">End Date</label>
            <div className="relative">
              <FaCalendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="date"
                className="input pl-10"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
          </div>

          <div className="flex items-end gap-2">
            <button
              onClick={generateReport}
              className="btn btn-primary flex items-center gap-2 w-full"
            >
              <FaFilter />
              Generate Report
            </button>
          </div>
        </div>
      </div>

      {/* Export Controls */}
      <div className="card mb-6">
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => exportReport('PDF')}
            className="btn bg-red-600 hover:bg-red-700 text-white flex items-center gap-2"
          >
            <FaFilePdf />
            Export as PDF
          </button>
          <button
            onClick={() => exportReport('Excel')}
            className="btn bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
          >
            <FaFileExcel />
            Export as Excel
          </button>
          <button
            onClick={() => exportReport('Print')}
            className="btn bg-gray-600 hover:bg-gray-700 text-white flex items-center gap-2"
          >
            <FaPrint />
            Print Report
          </button>
          <button className="btn btn-primary flex items-center gap-2">
            <FaDownload />
            Download All Data
          </button>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Appointments & Revenue */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Monthly Appointments & Revenue</h3>
          <Bar 
            data={monthlyData} 
            options={{ 
              responsive: true,
              plugins: {
                legend: {
                  position: 'top',
                }
              }
            }} 
          />
        </div>

        {/* Revenue Trend */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Revenue Trend</h3>
          <Line 
            data={revenueTrendData} 
            options={{ 
              responsive: true,
              plugins: {
                legend: {
                  position: 'top',
                }
              }
            }} 
          />
        </div>

        {/* Doctor Performance */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Doctor Performance</h3>
          <Bar 
            data={doctorPerformanceData} 
            options={{ 
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              }
            }} 
          />
        </div>

        {/* Weekly Appointments */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-6">Weekly Appointments</h3>
          <Bar 
            data={weeklyData} 
            options={{ 
              responsive: true,
              plugins: {
                legend: {
                  display: false
                }
              }
            }} 
          />
        </div>
      </div>


    </div>
  );
};

export default Reports;