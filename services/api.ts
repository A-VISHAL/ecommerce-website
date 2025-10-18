import { 
    Order, OrderStatus, Category, Lead, Deal, Activity, Ticket, User, UserRole, 
    DashboardStats, SalesChartDataPoint, SatisfactionChartDataPoint, AgentPerformanceData,
    // FIX: Import enums to use in mock data
    LeadStatus, PipelineStage, InteractionType, SupportTicketStatus
} from '../src/types';

// --- MOCK API DATA ---
// This data simulates what a real backend API would return.

const MOCK_ORDERS: Order[] = [
    { id: '#9685', customer: { name: 'Bessie Cooper', avatarUrl: 'https://i.pravatar.cc/100?img=1' }, address: { country: 'Indonesia', city: 'Jakarta', details: 'Kemayoran' }, product: { name: 'Cannubio', description: 'New York Chair', category: 'Bedroom' }, date: '2021-08-05', status: OrderStatus.DELIVERED },
    { id: '#9643', customer: { name: 'Jenny Wilson', avatarUrl: 'https://i.pravatar.cc/100?img=2' }, address: { country: 'Indonesia', city: 'Surabaya', details: 'Kebolen' }, product: { name: 'Koertell', description: 'Smatrik Chair', category: 'Cafe' }, date: '2021-08-05', status: OrderStatus.PREPARED },
    { id: '#9653', customer: { name: 'Dianne Russell', avatarUrl: 'https://i.pravatar.cc/100?img=3' }, address: { country: 'Singapore', city: 'Singapore', details: 'Kay Poh Rd, SG' }, product: { name: 'Bludoll', description: 'Leather Brown Sofa', category: 'Living Room' }, date: '2021-08-05', status: OrderStatus.DELIVERED },
    { id: '#9231', customer: { name: 'Robert Fox', avatarUrl: 'https://i.pravatar.cc/100?img=4' }, address: { country: 'Indonesia', city: 'Jakarta', details: 'Kemayoran' }, product: { name: 'Cannubio', description: 'New York Chair', category: 'Bedroom' }, date: '2021-08-05', status: OrderStatus.COMPLETED },
];
const MOCK_LEADS: Lead[] = [
    // FIX: Use LeadStatus enum instead of string literal
    { id: 'L1', customerName: 'Globex Corp', status: LeadStatus.CLOSED_WON, dealValue: 50000, source: 'Web', assignedRep: 'John Doe', createdAt: '2023-10-25T10:00:00Z' },
    // FIX: Use LeadStatus enum instead of string literal
    { id: 'L2', customerName: 'Soylent Corp', status: LeadStatus.NEGOTIATION, dealValue: 75000, source: 'Referral', assignedRep: 'Jane Smith', createdAt: '2023-10-22T10:00:00Z' },
];
const MOCK_DEALS: Deal[] = [
    // FIX: Use PipelineStage enum instead of string literal
    { id: 'D1', title: 'Website Redesign', customerId: '1', value: 15000, closeDate: '2023-11-30T10:00:00Z', stage: PipelineStage.PROPOSAL },
    // FIX: Use PipelineStage enum instead of string literal
    { id: 'D2', title: 'Cloud Migration', customerId: '2', value: 30000, closeDate: '2023-12-15T10:00:00Z', stage: PipelineStage.NEGOTIATION },
];
const MOCK_ACTIVITIES: Activity[] = [
    // FIX: Use InteractionType enum instead of string literal
    { id: 'I1', customerId: '1', customerName: 'Acme Corporation', type: InteractionType.EMAIL, date: '2023-10-26T14:00:00Z', summary: 'Sent proposal for website redesign.', agent: 'John Doe' },
    // FIX: Use InteractionType enum instead of string literal
    { id: 'I2', customerId: '2', customerName: 'Stark Industries', type: InteractionType.CALL, date: '2023-10-25T11:30:00Z', summary: 'Follow-up call regarding cloud migration.', agent: 'Jane Smith' },
];
const MOCK_TICKETS: Ticket[] = [
    // FIX: Use SupportTicketStatus enum instead of string literal
    { id: 'T1', customerId: '1', customerName: 'Acme Corporation', issue: 'Cannot log in to portal', priority: 'High', status: SupportTicketStatus.OPEN, assignedAgent: 'Emily White', createdAt: '2023-10-26T18:00:00Z' },
    // FIX: Use SupportTicketStatus enum instead of string literal
    { id: 'T2', customerId: '2', customerName: 'Stark Industries', issue: 'Billing question', priority: 'Medium', status: SupportTicketStatus.IN_PROGRESS, assignedAgent: 'Michael Brown', createdAt: '2023-10-25T15:00:00Z' },
];
const MOCK_USERS: User[] = [
  { name: 'Admin', role: UserRole.ADMIN },
  { name: 'John Doe', role: UserRole.AGENT },
  { name: 'Admin Nova', role: UserRole.ADMIN },
  { name: 'Peter Jones', role: UserRole.AGENT },
  { name: 'Standard User', role: UserRole.USER },
];

// --- API SIMULATION ---
// Each function simulates a network request with a delay.

const apiCall = <T>(data: T, delay = 500): Promise<T> => 
    new Promise(resolve => setTimeout(() => resolve(data), delay));

// Dashboard APIs
export const fetchDashboardStats = (): Promise<DashboardStats> =>
    apiCall({ totalSales: 125000, newCustomers: 8, newLeads: 23, openTickets: 5 });

export const fetchSalesSummary = (): Promise<SalesChartDataPoint[]> =>
    apiCall([
        { name: 'Jan', Sales: 12000 }, { name: 'Feb', Sales: 19000 }, { name: 'Mar', Sales: 15000 },
        { name: 'Apr', Sales: 21000 }, { name: 'May', Sales: 18000 }, { name: 'Jun', Sales: 25000 },
    ]);

export const fetchCustomerSatisfaction = (): Promise<SatisfactionChartDataPoint[]> =>
    apiCall([
        { name: 'Very Satisfied', value: 400 }, { name: 'Satisfied', value: 300 },
        { name: 'Neutral', value: 150 }, { name: 'Unsatisfied', value: 100 },
    ]);

export const fetchAgentPerformance = (): Promise<AgentPerformanceData[]> =>
    apiCall([
        { name: 'John Doe', interactions: 45, leadsClosed: 8 },
        { name: 'Jane Smith', interactions: 62, leadsClosed: 12 },
        { name: 'Peter Jones', interactions: 38, leadsClosed: 5 },
    ]);

// View-specific APIs
export const fetchOrders = async (filters: { status?: OrderStatus, category?: Category, search?: string }): Promise<Order[]> => {
    // In a real API, filtering would happen on the server.
    // Here, we simulate it on the client.
    let data = MOCK_ORDERS;
    if (filters.status) {
        data = data.filter(o => o.status === filters.status);
    }
    // Add other filters as needed...
    return apiCall(data);
};

export const fetchLeads = (): Promise<Lead[]> => apiCall(MOCK_LEADS);
export const fetchDeals = (): Promise<Deal[]> => apiCall(MOCK_DEALS);
export const fetchActivities = (): Promise<Activity[]> => apiCall(MOCK_ACTIVITIES);
export const fetchSupportTickets = (): Promise<Ticket[]> => apiCall(MOCK_TICKETS);
export const fetchUsers = (): Promise<User[]> => apiCall(MOCK_USERS);
