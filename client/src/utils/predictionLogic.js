/**
 * Calculates the health score and status of a cylinder based on its parameters.
 * This function is deterministic: same inputs will always yield the same output.
 * 
 * @param {Object} cylinder - The cylinder object containing parameters
 * @returns {Object} - { score: number, status: 'Safe' | 'Defective', message: string }
 */
export const calculateHealthScore = (cylinder) => {
    let score = 100;
    const defects = [];

    // 1. Pressure Check (Ideal: 2000-3000 psi)
    const pressure = parseInt(cylinder.pressure);
    if (pressure < 1000) {
        score -= 40;
        defects.push("Critically low pressure");
    } else if (pressure < 1800) {
        score -= 15;
        defects.push("Low pressure");
    } else if (pressure > 3500) {
        score -= 30;
        defects.push("Dangerously high pressure");
    }

    // 2. Leakage Check
    if (cylinder.leakage === 'Major') {
        score -= 50;
        defects.push("Major leakage detected");
    } else if (cylinder.leakage === 'Minor') {
        score -= 20;
        defects.push("Minor leakage detected");
    }

    // 3. Valve Condition
    if (cylinder.valveCondition === 'Damaged') {
        score -= 40;
        defects.push("Valve damaged");
    } else if (cylinder.valveCondition === 'Worn') {
        score -= 15;
        defects.push("Valve worn");
    }

    // 4. Rust Level
    if (cylinder.rustLevel === 'High') {
        score -= 30;
        defects.push("High rust level");
    } else if (cylinder.rustLevel === 'Medium') {
        score -= 15;
        defects.push("Medium rust level");
    }

    // 5. Temperature Check (Ideal: < 50 C)
    const temp = parseInt(cylinder.temperature);
    if (temp > 60) {
        score -= 25;
        defects.push("High temperature");
    }

    // Normalize score to 0.00 - 1.00 range
    let normalizedScore = Math.max(0, score) / 100;

    // Determine Status
    // If score < 0.7 OR any critical defect exists, mark as Defective
    const isCritical = defects.some(d => d.includes("Critical") || d.includes("Major") || d.includes("Damaged") || d.includes("High rust"));
    const status = (normalizedScore >= 0.7 && !isCritical) ? 'Safe' : 'Defective';

    // If status is Defective but score is high (due to critical flag), cap score
    if (status === 'Defective' && normalizedScore > 0.69) {
        normalizedScore = 0.65;
    }

    return {
        score: normalizedScore.toFixed(2),
        status: status,
        message: status === 'Safe'
            ? 'Cylinder is Safe to use.'
            : `Defective: ${defects[0] || 'Multiple issues detected'}`,
        defects: defects
    };
};
