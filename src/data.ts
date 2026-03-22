import type { Menu, TimeSlot, Reservation } from './types';

export const menus: Menu[] = [
    {
        id: 'profile',
        name: 'プロフィール撮影',
        price: '¥15,000',
        priceValue: 15000,
        duration: '60分',
        description: 'SNS・HP用のプロフィール写真撮影。自然光を活かした、あなたらしい一枚をお届けします。',
        icon: '📷',
    },
    {
        id: 'family',
        name: '家族写真撮影',
        price: '¥25,000',
        priceValue: 25000,
        duration: '90分',
        description: '屋外またはスタジオでの家族写真撮影。お子さまの自然な笑顔を大切に撮影いたします。',
        icon: '👨‍👩‍👧‍👦',
    },
    {
        id: 'event',
        name: 'イベント撮影',
        price: '¥40,000〜',
        priceValue: 40000,
        duration: '応相談',
        description: 'イベント・記念日向け撮影プラン。特別な日の思い出を、より美しく残します。',
        icon: '🎉',
    },
];

export const getTimeSlotsForDate = (dateStr: string): TimeSlot[] => {
    // PoCなのでサンプルの空き状況を返す
    const day = new Date(dateStr).getDay();
    const baseSlots = [
        { time: '10:00', available: true },
        { time: '11:00', available: true },
        { time: '12:00', available: false },
        { time: '13:00', available: true },
        { time: '14:00', available: true },
        { time: '15:00', available: day !== 6 },
        { time: '16:00', available: true },
        { time: '17:00', available: day !== 0 },
    ];
    return baseSlots;
};

export const isDateAvailable = (date: Date): boolean => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = date.getDay();
    // 火曜定休日、過去の日付は不可
    if (date < today) return false;
    if (day === 2) return false; // 火曜定休
    return true;
};

export const sampleReservations: Reservation[] = [
    {
        id: 'RSV-2026-001',
        date: '2026-03-23',
        time: '10:00',
        customerName: '田中 美咲',
        customerEmail: 'tanaka.misaki@example.com',
        customerPhone: '090-1234-5678',
        customerNotes: '3歳の子どもと一緒です。人見知りがあるので少しゆっくり進めていただけると嬉しいです。',
        menuId: 'family',
        menuName: '家族写真撮影',
        price: '¥25,000',
        priceValue: 25000,
        status: '予約確定',
        createdAt: '2026-03-18',
        adminMemo: '子ども用小物を準備',
    },
    {
        id: 'RSV-2026-002',
        date: '2026-03-23',
        time: '13:00',
        customerName: '佐藤 健一',
        customerEmail: 'sato.kenichi@example.com',
        customerPhone: '080-2345-6789',
        customerNotes: 'ビジネス用のプロフィール写真をお願いします。',
        menuId: 'profile',
        menuName: 'プロフィール撮影',
        price: '¥15,000',
        priceValue: 15000,
        status: '予約確定',
        createdAt: '2026-03-19',
        adminMemo: '',
    },
    {
        id: 'RSV-2026-003',
        date: '2026-03-24',
        time: '11:00',
        customerName: '鈴木 花子',
        customerEmail: 'suzuki.hanako@example.com',
        customerPhone: '070-3456-7890',
        customerNotes: '',
        menuId: 'family',
        menuName: '家族写真撮影',
        price: '¥25,000',
        priceValue: 25000,
        status: '仮予約',
        createdAt: '2026-03-20',
        adminMemo: '',
    },
    {
        id: 'RSV-2026-004',
        date: '2026-03-24',
        time: '14:00',
        customerName: '山田 太郎',
        customerEmail: 'yamada.taro@example.com',
        customerPhone: '090-4567-8901',
        customerNotes: '結婚10周年の記念撮影です。',
        menuId: 'event',
        menuName: 'イベント撮影',
        price: '¥40,000',
        priceValue: 40000,
        status: '決済待ち',
        createdAt: '2026-03-20',
        adminMemo: '記念日用セットを準備',
    },
    {
        id: 'RSV-2026-005',
        date: '2026-03-25',
        time: '10:00',
        customerName: '高橋 愛',
        customerEmail: 'takahashi.ai@example.com',
        customerPhone: '080-5678-9012',
        customerNotes: 'SNS用のプロフィール写真をナチュラルな雰囲気で撮っていただきたいです。',
        menuId: 'profile',
        menuName: 'プロフィール撮影',
        price: '¥15,000',
        priceValue: 15000,
        status: '仮予約',
        createdAt: '2026-03-21',
        adminMemo: '',
    },
    {
        id: 'RSV-2026-006',
        date: '2026-03-25',
        time: '15:00',
        customerName: '伊藤 真一',
        customerEmail: 'ito.shinichi@example.com',
        customerPhone: '090-6789-0123',
        customerNotes: '七五三の記念撮影です。衣装は持ち込みます。',
        menuId: 'family',
        menuName: '家族写真撮影',
        price: '¥25,000',
        priceValue: 25000,
        status: '予約確定',
        createdAt: '2026-03-19',
        adminMemo: '持ち込み衣装あり。スタジオ背景Bを使用予定。',
    },
    {
        id: 'RSV-2026-007',
        date: '2026-03-21',
        time: '11:00',
        customerName: '渡辺 さくら',
        customerEmail: 'watanabe.sakura@example.com',
        customerPhone: '070-7890-1234',
        customerNotes: '',
        menuId: 'profile',
        menuName: 'プロフィール撮影',
        price: '¥15,000',
        priceValue: 15000,
        status: '来店済み',
        createdAt: '2026-03-15',
        adminMemo: '撮影完了。データ納品済み。',
    },
    {
        id: 'RSV-2026-008',
        date: '2026-03-22',
        time: '10:00',
        customerName: '小林 大輔',
        customerEmail: 'kobayashi.daisuke@example.com',
        customerPhone: '080-8901-2345',
        customerNotes: '体調不良のためキャンセルしたいです。',
        menuId: 'event',
        menuName: 'イベント撮影',
        price: '¥40,000',
        priceValue: 40000,
        status: 'キャンセル',
        createdAt: '2026-03-16',
        adminMemo: 'お客様都合によるキャンセル。',
    },
];

export const getStatusBadgeClass = (status: string): string => {
    switch (status) {
        case '仮予約': return 'badge-tentative';
        case '決済待ち': return 'badge-pending';
        case '予約確定': return 'badge-confirmed';
        case '来店済み': return 'badge-visited';
        case 'キャンセル': return 'badge-cancelled';
        default: return '';
    }
};
