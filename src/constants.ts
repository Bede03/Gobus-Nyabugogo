/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Booking, Route } from './types';

export const RECENT_BOOKINGS: Booking[] = [
  {
    id: '1',
    passenger: { name: 'Uwimana Keza', id: 'TX-90210' },
    route: 'Kigali → Rubavu',
    departure: 'Today, 14:30',
    status: 'Confirmed',
    amount: 'RWF 5,000',
    seat: '12A'
  },
  {
    id: '2',
    passenger: { name: 'Jean Mugabo', id: 'TX-90211' },
    route: 'Kigali → Huye',
    departure: 'Today, 15:00',
    status: 'Pending',
    amount: 'RWF 3,500',
    seat: '12B'
  },
  {
    id: '3',
    passenger: { name: 'Alice Butera', id: 'TX-90212' },
    route: 'Kigali → Musanze',
    departure: 'Today, 14:45',
    status: 'Cancelled',
    amount: 'RWF 4,000',
    seat: '13A'
  },
  {
    id: '4',
    passenger: { name: 'Samuel Nkurunziza', id: 'TX-90213' },
    route: 'Kigali → Kayonza',
    departure: 'Today, 16:20',
    status: 'Confirmed',
    amount: 'RWF 2,800',
    seat: '13B'
  }
];

export const POPULAR_ROUTES: Route[] = [
  {
    id: '1',
    name: 'Kigali to Gisenyi',
    duration: '3 hours',
    price: '5,000 RWF',
    tag: 'Daily Express',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBrKaSj-cZCfxHY30MbPpjOIzR3h_1KLEYFM26CnO_q0lR_XdTGw2HuHaSeQc0S9-HcxnCoBpuAGiZrMTBbxzF0goz4Dq_QWzSN4LVVuNUPsfp7x6PQJO-jH9o1KouwF5_EyFVEF1kPsJc3AbmtiYzqgP6eJRuCXFehdi1wCkKcjIhIJYMRKXNXNAeVQJWr8kbHbBI2U-7uS-kSENDULU1gJxkmSh99VlX4iYLF0cjD4ToerLf2pqBjoD7yQA-WSh0eCb4xhDgZATo'
  },
  {
    id: '2',
    name: 'Kigali to Musanze',
    duration: '2 hours',
    price: '2,500 RWF',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDIkvFw4-SIn5K_JT8C4_bZh4IG89xVbIG8SeO9PHMuBfPlWOW7CLAhwxMBNncJaaAPpqhgh1AO-sLzISYCtiYt5LGkoP5JFJovyftI9FS04Br1T8PKn4k0_hHtd8Ld9sSs6JHYqBPAEzkXxWylMoLP96rYH3FjdmWif1Ha0k_-oZdP__QyUtkJYi6FBTceHrN0w1-iCulzvJXHabTEb-jO-j0S2nNODHAHiujfSXXbsUdPl4MHagSrUhXTtteodXHAELQFtaOuJ6c'
  },
  {
    id: '3',
    name: 'Kigali to Huye',
    duration: '2.5 hours',
    price: '3,200 RWF',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDvWMLFc4dkxVEU3yElrTwDibENwXLOcNj6MEPMJnzOt0ha9jF1ctCZoiT8dkigKJpaUq6_AGa8aKltf8IDNCg4fKIKzS8UZuPoBPHkdi231iU05db3GyJfeKxF-V9W-ReteOI-TIqMuNrBfBxlsc4C1nKheWhvOksZoz22w3BllsKq56o6xLNcYvbIAhZjVelf23r_pXfzGGs08MJFyvo5SC6DTxcqPa2Nfj7M44aU3025YgTXWKl7t-2YvSM2smE_HPAZDz4nJbs'
  }
];
