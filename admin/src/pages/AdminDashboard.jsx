import React, { useEffect, useState } from "react";
import api from "../shared/api.js";
import { useAdminAuth } from "../context/adminAuthContext.jsx";
import "../styles/dashboard.css";

// --- NEW: Import Chart.js components ---
import { Doughnut } from 'react-chartjs-2';
import {
  Chart,
  ArcElement,
  Tooltip,
  Legend,
  Title
} from 'chart.js';

// --- NEW: Register Chart.js components ---
Chart.register(
  ArcElement,
  Tooltip,
  Legend,
  Title
);

// --- NEW: Helper function to process property data ---
// This function counts properties by location
const processPropertyData = (properties) => {
  // 1. Count occurrences of each location
  const locationCounts = properties.reduce((acc, property) => {
    // Use 'Unknown' if location is missing
    const location = property.location ? property.location.trim() : 'Unknown';
    acc[location] = (acc[location] || 0) + 1;
    return acc;
  }, {});

  // 2. Format for Chart.js
  const labels = Object.keys(locationCounts);
  const data = Object.values(locationCounts);

  // 3. Return the data structure Chart.js needs
  return {
    labels: labels,
    datasets: [
      {
        label: 'Properties',
        data: data,
        // Use our attractive color palette!
        backgroundColor: [
          'rgba(106, 17, 203, 0.7)', // --primary-purple
          'rgba(247, 121, 125, 0.7)', // --accent-pink
          'rgba(137, 247, 254, 0.7)', // --light-blue
          'rgba(251, 191, 36, 0.7)',  // A nice yellow
          'rgba(52, 211, 153, 0.7)', // A green
        ],
        borderColor: [
          'rgba(106, 17, 203, 1)',
          'rgba(247, 121, 125, 1)',
          'rgba(137, 247, 254, 1)',
          'rgba(251, 191, 36, 1)',
          'rgba(52, 211, 153, 1)',
        ],
        borderWidth: 1,
      },
    ],
  };
};

// --- NEW: Chart options ---
const chartOptions = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top',
    },
    title: {
      display: true,
      text: 'Properties by Location',
      font: {
        size: 18,
      }
    },
  },
};


export default function AdminDashboard() {
  const { auth } = useAdminAuth();
  const [propertiesCount, setPropertiesCount] = useState(0);
  
  // --- MODIFIED: Hardcoded user count to 2 ---
  const [usersCount, setUsersCount] = useState(2); 
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // --- NEW: State to hold chart data ---
  const [propertyChartData, setPropertyChartData] = useState(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setError("");
        
        const propsRes = await api.get("/api/properties", {
          headers: { Authorization: `Bearer ${auth?.token}` },
        });

        const properties = propsRes.data; // Get the array
        setPropertiesCount(properties.length);

        // --- NEW: Process the data and set it for the chart ---
        const processedData = processPropertyData(properties);
        setPropertyChartData(processedData);

        // Optional: fetch users count if you have /users endpoint
        // const usersRes = await api.get("/users", {
        //   headers: { Authorization: `Bearer ${auth?.token}` },
        // });
        // setUsersCount(usersRes.data.length);

      } catch (err) {
        console.error(err);
        setError("Failed to fetch dashboard stats");
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [auth]);

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p className="error-msg">{error}</p>;

  return (
    <div className="dashboard-container">
      <h2>Admin Dashboard</h2>

      <div className="dashboard-stats">
        {/* --- MODIFIED: Added 'purple' class from dashboard.css --- */}
        <div className="stat-card purple">
          <h3>Total Properties</h3>
          <p>{propertiesCount}</p>
        </div>

        {/* --- MODIFIED: Added 'pink' class from dashboard.css --- */}
        <div className="stat-card pink">
          <h3>Total Users</h3>
          <p>{usersCount}</p> {/* This will now show 2 */}
        </div>
      </div>

      {/* --- MODIFIED: Replaced placeholder with chart --- */}
      <div className="dashboard-charts">
        {/* Only render the chart if the data is ready */}
        {propertyChartData ? (
          <Doughnut data={propertyChartData} options={chartOptions} />
        ) : (
          <p>Loading chart data...</p>
        )}
      </div>
    </div>
  );
}