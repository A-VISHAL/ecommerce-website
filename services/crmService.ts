import { Order, OrderStatus, Category, CrmData, LeadStatus, PipelineStage, InteractionType, SupportTicketStatus, Customer, Sale, Lead, Deal, Interaction, SupportTicket } from '../src/types';

const orders: Order[] = [
    { id: '#9685', customer: { name: 'Bessie Cooper', avatarUrl: 'https://i.pravatar.cc/100?img=1' }, address: { country: 'Indonesia', city: 'Jakarta', details: 'Kemayoran' }, product: { name: 'Cannubio', description: 'New York Chair', category: 'Bedroom' }, date: '2021-08-05', status: OrderStatus.DELIVERED },
    { id: '#9643', customer: { name: 'Jenny Wilson', avatarUrl: 'https://i.pravatar.cc/100?img=2' }, address: { country: 'Indonesia', city: 'Surabaya', details: 'Kebolen' }, product: { name: 'Koertell', description: 'Smatrik Chair', category: 'Cafe' }, date: '2021-08-05', status: OrderStatus.PREPARED },
    { id: '#9653', customer: { name: 'Dianne Russell', avatarUrl: 'https://i.pravatar.cc/100?img=3' }, address: { country: 'Singapore', city: 'Singapore', details: 'Kay Poh Rd, SG' }, product: { name: 'Bludoll', description: 'Leather Brown Sofa', category: 'Living Room' }, date: '2021-08-05', status: OrderStatus.DELIVERED },
    { id: '#9231', customer: { name: 'Robert Fox', avatarUrl: 'https://i.pravatar.cc/100?img=4' }, address: { country: 'Indonesia', city: 'Jakarta', details: 'Kemayoran' }, product: { name: 'Cannubio', description: 'New York Chair', category: 'Bedroom' }, date: '2021-08-05', status: OrderStatus.COMPLETED },
    { id: '#9857', customer: { name: 'Ronald Richards', avatarUrl: 'https://i.pravatar.cc/100?img=5' }, address: { country: 'Singapore', city: 'Singapore', details: 'Kay Poh Rd, SG' }, product: { name: 'Caligaris', description: 'Fifties Metal Chair', category: 'Office' }, date: '2021-08-04', status: OrderStatus.DELIVERED },
    { id: '#9421', customer: { name: 'Jerome Bell', avatarUrl: 'https://i.pravatar.cc/100?img=6' }, address: { country: 'Vietnam', city: 'Ho Chi Minh', details: 'VN' }, product: { name: 'Koertell', description: 'Smatrik Chair', category: 'Cafe' }, date: '2021-08-07', status: OrderStatus.DELIVERED },
    { id: '#9867', customer: { name: 'Devon Lane', avatarUrl: 'https://i.pravatar.cc/100?img=7' }, address: { country: 'Indonesia', city: 'Jakarta', details: 'Kemayoran' }, product: { name: 'Cannubio', description: 'New York Chair', category: 'Bedroom' }, date: '2021-08-07', status: OrderStatus.DELIVERED },
    { id: '#9583', customer: { name: 'Albert Flores', avatarUrl: 'https://i.pravatar.cc/100?img=8' }, address: { country: 'Vietnam', city: 'Ho Chi Minh', details: 'VN' }, product: { name: 'Bludoll', description: 'Leather Brown Sofa', category: 'Living Room' }, date: '2021-08-04', status: OrderStatus.COMPLETED },
    { id: '#9123', customer: { name: 'Kathryn Murphy', avatarUrl: 'https://i.pravatar.cc/100?img=9' }, address: { country: 'Thailand', city: 'Bangkok', details: 'BK' }, product: { name: 'KitchenAid', description: 'Artisan Stand Mixer', category: 'Kitchen' }, date: '2021-08-03', status: OrderStatus.PREPARED },
    { id: '#9456', customer: { name: 'Cody Fisher', avatarUrl: 'https://i.pravatar.cc/100?img=10' }, address: { country: 'Malaysia', city: 'Kuala Lumpur', details: 'KL' }, product: { name: 'Office Desk', description: 'Modern Executive Desk', category: 'Office' }, date: '2021-08-02', status: OrderStatus.COMPLETED },
    { id: '#9789', customer: { name: 'Jane Cooper', avatarUrl: 'https://i.pravatar.cc/100?img=11' }, address: { country: 'Indonesia', city: 'Bandung', details: 'BDG' }, product: { name: 'Cafe Table', description: 'Round Bistro Table', category: 'Cafe' }, date: '2021-08-01', status: OrderStatus.DELIVERED },
    { id: '#9999', customer: { name: 'Wade Warren', avatarUrl: 'https://i.pravatar.cc/100?img=12' }, address: { country: 'Singapore', city: 'Singapore', details: 'Orchard Road' }, product: { name: 'Luxury Bed Frame', description: 'King Size Upholstered', category: 'Bedroom' }, date: '2021-07-31', status: OrderStatus.PREPARED },
];

export const getOrders = async (): Promise<Order[]> => {
    // Simulate network delay
    await new Promise(res => setTimeout(res, 500));
    return orders;
};

// Full CRM Data
const customers: Customer[] = [
    { id: '1', name: 'Acme Corporation' },
    { id: '2', name: 'Stark Industries' },
    { id: '3', name: 'Wayne Enterprises' },
    { id: '4', name: 'Cyberdyne Systems' },
    { id: '5', name: 'Ollivanders Wand Shop' },
];

const sales: Sale[] = Array.from({ length: 12 }, (_, i) => ({
    date: `2023-${String(i + 1).padStart(2, '0')}-15T10:00:00Z`,
    amount: Math.floor(Math.random() * (25000 - 8000 + 1) + 8000),
}));

const leads: Lead[] = [
    { id: 'L1', customerName: 'Globex Corp', status: LeadStatus.CLOSED_WON, dealValue: 50000, source: 'Web', assignedRep: 'John Doe', createdAt: '2023-10-25T10:00:00Z' },
    { id: 'L2', customerName: 'Soylent Corp', status: LeadStatus.NEGOTIATION, dealValue: 75000, source: 'Referral', assignedRep: 'Jane Smith', createdAt: '2023-10-22T10:00:00Z' },
    { id: 'L3', customerName: 'Initech', status: LeadStatus.INTERESTED, dealValue: 20000, source: 'Cold Call', assignedRep: 'John Doe', createdAt: '2023-10-20T10:00:00Z' },
    { id: 'L4', customerName: 'Umbrella Corp', status: LeadStatus.CLOSED_LOST, dealValue: 40000, source: 'Web', assignedRep: 'Peter Jones', createdAt: '2023-09-15T10:00:00Z' },
     { id: 'L5', customerName: 'Hooli', status: LeadStatus.QUALIFIED, dealValue: 60000, source: 'Web', assignedRep: 'Jane Smith', createdAt: '2023-10-28T10:00:00Z' },
];

const deals: Deal[] = [
    { id: 'D1', title: 'Website Redesign', customerId: '1', value: 15000, closeDate: '2023-11-30T10:00:00Z', stage: PipelineStage.PROPOSAL },
    { id: 'D2', title: 'Cloud Migration', customerId: '2', value: 30000, closeDate: '2023-12-15T10:00:00Z', stage: PipelineStage.NEGOTIATION },
    { id: 'D3', title: 'Marketing Campaign', customerId: '3', value: 10000, closeDate: '2023-11-20T10:00:00Z', stage: PipelineStage.QUALIFICATION },
    { id: 'D4', title: 'New Hardware Rollout', customerId: '1', value: 45000, closeDate: '2023-10-31T10:00:00Z', stage: PipelineStage.CLOSED_WON },
];

const interactions: Interaction[] = [
    { id: 'I1', customerId: '1', type: InteractionType.EMAIL, date: '2023-10-26T14:00:00Z', summary: 'Sent proposal for website redesign.', agent: 'John Doe' },
    { id: 'I2', customerId: '2', type: InteractionType.CALL, date: '2023-10-25T11:30:00Z', summary: 'Follow-up call regarding cloud migration.', agent: 'Jane Smith' },
    { id: 'I3', customerId: '3', type: InteractionType.MEETING, date: '2023-10-24T09:00:00Z', summary: 'Initial discovery meeting about marketing needs.', agent: 'John Doe' },
    { id: 'I4', customerId: '4', type: InteractionType.MESSAGE, date: '2023-10-23T16:20:00Z', summary: 'Quick chat about project timeline.', agent: 'Peter Jones' },
];

const supportTickets: SupportTicket[] = [
    { id: 'T1', customerId: '1', issue: 'Cannot log in to portal', priority: 'High', status: SupportTicketStatus.OPEN, assignedAgent: 'Emily White', createdAt: '2023-10-26T18:00:00Z' },
    { id: 'T2', customerId: '2', issue: 'Billing question', priority: 'Medium', status: SupportTicketStatus.IN_PROGRESS, assignedAgent: 'Michael Brown', createdAt: '2023-10-25T15:00:00Z' },
    { id: 'T3', customerId: '3', issue: 'Feature request for reporting', priority: 'Low', status: SupportTicketStatus.RESOLVED, assignedAgent: 'Emily White', createdAt: '2023-10-24T12:00:00Z' },
    { id: 'T4', customerId: '5', issue: 'API integration help', priority: 'High', status: SupportTicketStatus.CLOSED, assignedAgent: 'Michael Brown', createdAt: '2023-09-30T10:00:00Z' },
];

const crmData: CrmData = {
    customers,
    sales,
    leads,
    deals,
    interactions,
    supportTickets,
};

export const getCrmData = async (): Promise<CrmData> => {
    // Simulate network delay
    await new Promise(res => setTimeout(res, 500));
    return crmData;
};
