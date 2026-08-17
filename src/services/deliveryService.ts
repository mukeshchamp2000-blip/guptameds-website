/**
 * Centralized Delivery Logic for GuptaMeds
 * Current Phase: Lucknow 50 KM Radius
 */

// Coordinates for Gupta Medical Store
// Surendra Nagar Rd, Surender Nagar, Ismailganj, Kamta, Lucknow, Uttar Pradesh 226028
const STORE_LOCATION = {
    lat: 26.8680, 
    lng: 81.0180
};

const MAX_DELIVERY_RADIUS_KM = 50;

// Haversine formula to calculate distance between two coordinates
function calculateDistanceKM(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371; // Earth's radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = 
        Math.sin(dLat/2) * Math.sin(dLat/2) +
        Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * 
        Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
}

export interface DeliveryValidationResult {
    isDeliverable: boolean;
    distance?: number;
    message: string;
}

export const validateDeliveryArea = async (postalCode: string, userLat?: number, userLng?: number): Promise<DeliveryValidationResult> => {
    // Phase 1: Simple Postal Code matching for Lucknow if coordinates aren't provided
    // Lucknow postal codes generally start with 226
    
    if (!userLat || !userLng) {
        const isLucknow = postalCode.startsWith('226');
        if (isLucknow) {
            return { isDeliverable: true, message: 'Delivery available in your area.' };
        } else {
            return { 
                isDeliverable: false, 
                message: 'Currently, we only deliver within Lucknow (approx 50km radius from Gupta Medical Store).' 
            };
        }
    }

    // If we have precise coordinates (e.g. from a Geolocation API)
    const distance = calculateDistanceKM(STORE_LOCATION.lat, STORE_LOCATION.lng, userLat, userLng);
    
    if (distance <= MAX_DELIVERY_RADIUS_KM) {
        return { 
            isDeliverable: true, 
            distance: Math.round(distance), 
            message: 'Delivery available in your area.' 
        };
    } else {
        return { 
            isDeliverable: false, 
            distance: Math.round(distance), 
            message: `Currently, we only deliver within ${MAX_DELIVERY_RADIUS_KM}km. You are ${Math.round(distance)}km away.` 
        };
    }
};

export const getDeliveryCharge = (subtotal: number): number => {
    // Example logic: Free delivery over ₹500, otherwise ₹40
    if (subtotal >= 500) return 0;
    return 40;
};
