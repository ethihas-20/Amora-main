import React, { useState } from 'react';
import Dashboard from '../components/Admin/Dashboard';
import Login from '../components/Admin/Login';

const Admin = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    const handleLogin = () => {
        setIsAuthenticated(true);
    };

    return (
        <div>
            {isAuthenticated ? (
                <Dashboard />
            ) : (
                <Login onLogin={handleLogin} />
            )}
        </div>
    );
};

export default Admin;