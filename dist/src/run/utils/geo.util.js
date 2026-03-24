"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getDistance = getDistance;
exports.calculatePace = calculatePace;
exports.calculateSpeed = calculateSpeed;
function getDistance(lat1, lon1, lat2, lon2) {
    const R = 6371e3;
    const phi1 = (lat1 * Math.PI) / 180;
    const phi2 = (lat2 * Math.PI) / 180;
    const deltaPhi = ((lat2 - lat1) * Math.PI) / 180;
    const deltaLambda = ((lon2 - lon1) * Math.PI) / 180;
    const a = Math.sin(deltaPhi / 2) * Math.sin(deltaPhi / 2) +
        Math.cos(phi1) * Math.cos(phi2) * Math.sin(deltaLambda / 2) * Math.sin(deltaLambda / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
function calculatePace(durationSeconds, distanceMeters) {
    if (distanceMeters <= 0)
        return '0:00';
    const km = distanceMeters / 1000;
    const paceSecondsPerKm = durationSeconds / km;
    const minutes = Math.floor(paceSecondsPerKm / 60);
    const seconds = Math.floor(paceSecondsPerKm % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}
function calculateSpeed(durationSeconds, distanceMeters) {
    if (durationSeconds <= 0)
        return 0;
    const km = distanceMeters / 1000;
    const hours = durationSeconds / 3600;
    return Number((km / hours).toFixed(2));
}
//# sourceMappingURL=geo.util.js.map