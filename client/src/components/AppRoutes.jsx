import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../layouts/MainLayout';
import Dashboard from '../pages/Dashboard';
import AddCylinder from '../pages/AddCylinder';
import CylinderList from '../pages/CylinderList';
import CylinderDetail from '../pages/CylinderDetail';
import Alerts from '../pages/Alerts';
import Login from '../pages/Login';
import Register from '../pages/Register';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />

            <Route element={<ProtectedRoute />}>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Navigate to="/dashboard" replace />} />
                    <Route path="dashboard" element={<Dashboard />} />
                    <Route path="add-cylinder" element={<AddCylinder />} />
                    <Route path="cylinders" element={<CylinderList />} />
                    <Route path="cylinders/:id" element={<CylinderDetail />} />
                    <Route path="alerts" element={<Alerts />} />
                </Route>
            </Route>
        </Routes>
    );
};

export default AppRoutes;
