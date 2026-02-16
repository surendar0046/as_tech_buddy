export interface Booking {
    id: string;
    customerName: string;
    mobileNumber: string;
    location: string;
    serviceType: string;
    date: string; // ISO date string
    status: 'pending' | 'confirmed' | 'completed' | 'cancelled';
    createdAt: string;
}

const STORAGE_KEY = 'as_tech_buddy_bookings';

export const getBookings = (): Booking[] => {
    if (typeof window === 'undefined') return [];
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    try {
        return JSON.parse(stored);
    } catch (e) {
        console.error("Failed to parse bookings", e);
        return [];
    }
};

export const addBooking = (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>): Booking => {
    const bookings = getBookings();
    const newBooking: Booking = {
        ...booking,
        id: Math.random().toString(36).substr(2, 9),
        status: 'pending',
        createdAt: new Date().toISOString(),
    };
    bookings.push(newBooking);
    if (typeof window !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    }
    return newBooking;
};
