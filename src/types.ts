// 予約システム PoC 型定義

export interface Menu {
    id: string;
    name: string;
    price: string;
    priceValue: number;
    duration: string;
    description: string;
    icon: string;
}

export interface TimeSlot {
    time: string;
    available: boolean;
}

export interface CustomerInfo {
    name: string;
    email: string;
    phone: string;
    notes: string;
}

export type ReservationStatus = '仮予約' | '決済待ち' | '予約確定' | '来店済み' | 'キャンセル';

export interface Reservation {
    id: string;
    date: string;
    time: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    customerNotes: string;
    menuId: string;
    menuName: string;
    price: string;
    priceValue: number;
    status: ReservationStatus;
    createdAt: string;
    adminMemo: string;
}

export interface BookingState {
    selectedMenu: Menu | null;
    selectedDate: string | null;
    selectedTime: string | null;
    customerInfo: CustomerInfo;
}
