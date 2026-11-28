import React from 'react';

const Dashboard: React.FC = () => {
    return (
        <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome to the admin portal. Here you can manage the gallery and view key metrics.</p>
            <nav>
                <ul>
                    <li><a href="/admin/images">Manage Images</a></li>
                    <li><a href="/admin/stats">View Statistics</a></li>
                </ul>
            </nav>
        </div>
    );
};

export default Dashboard;