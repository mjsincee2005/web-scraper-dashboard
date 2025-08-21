import React from 'react';

const DashboardStats: React.FC = () => {
    const urlsProcessed = 120; // Example data
    const successRate = 85; // Example data
    const popularDomains = ['example.com', 'test.com', 'sample.org']; // Example data

    return (
        <div className="p-4 bg-white rounded-lg shadow-md">
            <h2 className="text-xl font-semibold mb-4">Dashboard Statistics</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-100 p-4 rounded-lg">
                    <h3 className="text-lg font-medium">URLs Processed</h3>
                    <p className="text-2xl font-bold">{urlsProcessed}</p>
                </div>
                <div className="bg-green-100 p-4 rounded-lg">
                    <h3 className="text-lg font-medium">Success Rate</h3>
                    <p className="text-2xl font-bold">{successRate}%</p>
                </div>
                <div className="bg-yellow-100 p-4 rounded-lg">
                    <h3 className="text-lg font-medium">Popular Domains</h3>
                    <ul className="list-disc pl-5">
                        {popularDomains.map((domain, index) => (
                            <li key={index}>{domain}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};

export default DashboardStats;