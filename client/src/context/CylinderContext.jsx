import React, { createContext, useContext, useState, useEffect } from 'react';
import { calculateHealthScore } from '../utils/predictionLogic';

export const CylinderContext = createContext();

export const CylinderProvider = ({ children }) => {
    const sortCylinders = (list) => {
        return [...list].sort((a, b) => Number(a.id) - Number(b.id));
    };

    const [cylinders, setCylinders] = useState([]);
    const [loading, setLoading] = useState(true);

    // Apply analysis logic to cylinders
    const analyzeCylinders = (data) => {
        const analyzed = data.map((cyl) => {
            const result = calculateHealthScore(cyl);
            return {
                ...cyl,
                predictionScore: result.score,
                status: result.status
            };
        });
        return sortCylinders(analyzed);
    };

    // Fetch cylinders from backend
    const fetchCylinders = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/cylinders');
            if (response.ok) {
                const data = await response.json();
                const processedData = analyzeCylinders(data);
                setCylinders(processedData);
            } else {
                const errorMsg = await response.text();
                console.error('Backend Error:', errorMsg);
            }
        } catch (error) {
            console.error('Connection Error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCylinders();
    }, []);

    const addCylinder = async (cylinder) => {
        try {
            const response = await fetch('http://localhost:8080/api/cylinders', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(cylinder),
            });
            if (response.ok) {
                const newCylinder = await response.json();
                const result = calculateHealthScore(newCylinder);
                const analyzedCylinder = {
                    ...newCylinder,
                    predictionScore: result.score,
                    status: result.status
                };

                setCylinders(prev => sortCylinders([...prev, analyzedCylinder]));
            }
        } catch (error) {
            console.error('Error adding cylinder:', error);
        }
    };

    const addCylinders = async (newCylinders) => {
        try {
            const response = await fetch('http://localhost:8080/api/cylinders/batch', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newCylinders),
            });
            if (response.ok) {
                const addedCylinders = await response.json();
                const processedData = analyzeCylinders(addedCylinders);
                setCylinders(prev => sortCylinders([...prev, ...processedData]));
            }
        } catch (error) {
            console.error('Error adding cylinders:', error);
        }
    };

    const updateCylinder = async (updatedCylinder) => {
        try {
            const response = await fetch(`http://localhost:8080/api/cylinders/${updatedCylinder.id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(updatedCylinder),
            });
            if (response.ok) {
                const data = await response.json();
                const result = calculateHealthScore(data);
                const analyzedCylinder = {
                    ...data,
                    predictionScore: result.score,
                    status: result.status
                };

                setCylinders(prev => sortCylinders(prev.map(c => c.id === analyzedCylinder.id ? analyzedCylinder : c)));
            }
        } catch (error) {
            console.error('Error updating cylinder:', error);
        }
    };

    const deleteCylinder = async (id) => {
        try {
            const response = await fetch(`http://localhost:8080/api/cylinders/${id}`, {
                method: 'DELETE',
            });
            if (response.ok) {
                setCylinders(prev => prev.filter(c => c.id !== id));
                return { success: true };
            }
            return { success: false };
        } catch (error) {
            console.error('Error deleting cylinder:', error);
            return { success: false };
        }
    };

    const getStats = () => {
        const total = cylinders.length;
        const defective = cylinders.filter(c => c.status === 'Defective').length;
        const safe = total - defective;
        return { total, defective, safe };
    };

    return (
        <CylinderContext.Provider value={{ cylinders, addCylinder, addCylinders, updateCylinder, deleteCylinder, getStats }}>
            {children}
        </CylinderContext.Provider>
    );
};
