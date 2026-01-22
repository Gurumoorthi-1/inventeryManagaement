import { useContext } from 'react';
import { CylinderContext } from '../context/CylinderContext';

export const useCylinder = () => {
    const context = useContext(CylinderContext);
    if (!context) {
        throw new Error('useCylinder must be used within a CylinderProvider');
    }
    return context;
};
