import { createContext, useContext, useState, type ReactNode } from 'react';
import type { Menu, CustomerInfo, BookingState } from '../types';

interface BookingContextType {
    state: BookingState;
    selectMenu: (menu: Menu) => void;
    selectDate: (date: string) => void;
    selectTime: (time: string) => void;
    setCustomerInfo: (info: CustomerInfo) => void;
    reset: () => void;
}

const initialState: BookingState = {
    selectedMenu: null,
    selectedDate: null,
    selectedTime: null,
    customerInfo: {
        name: '',
        email: '',
        phone: '',
        notes: '',
    },
};

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
    const [state, setState] = useState<BookingState>(initialState);

    const selectMenu = (menu: Menu) => {
        setState(prev => ({ ...prev, selectedMenu: menu }));
    };

    const selectDate = (date: string) => {
        setState(prev => ({ ...prev, selectedDate: date, selectedTime: null }));
    };

    const selectTime = (time: string) => {
        setState(prev => ({ ...prev, selectedTime: time }));
    };

    const setCustomerInfo = (info: CustomerInfo) => {
        setState(prev => ({ ...prev, customerInfo: info }));
    };

    const reset = () => {
        setState(initialState);
    };

    return (
        <BookingContext.Provider value={{ state, selectMenu, selectDate, selectTime, setCustomerInfo, reset }}>
            {children}
        </BookingContext.Provider>
    );
}

export function useBooking() {
    const context = useContext(BookingContext);
    if (!context) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
}
