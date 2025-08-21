import React from 'react';
import Sidebar from '../components/Sidebar';
import DashboardStats from '../components/DashboardStats';
import ScraperTable from '../components/ScraperTable';

const Dashboard: React.FC = () => {
    return (
        <div className="flex">
            <Sidebar />
            <div className="flex-1 p-4">
                <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
                <DashboardStats />
                <ScraperTable />
            </div>
        </div>
    );
};

export default Dashboard;