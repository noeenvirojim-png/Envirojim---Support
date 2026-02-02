import { RequestStatus } from '@/types/schema';

// Mock Data for the Visualizer
const ORDERS = [
    { id: '1', machine: 'CAT 320D', status: 'RECEIVED_AT_HQ', total: '$1,240.00' },
    { id: '2', machine: 'Volvo Penta', status: 'WAITING_PO', total: '$450.00' },
    { id: '3', machine: 'Generator X', status: 'DRAFT', total: '-' },
];

const STEPS: RequestStatus[] = [
    'DRAFT', 'PENDING_INTERNAL_APPROVAL', 'SENT_TO_ENVIROJIM', 'QUOTE_GENERATED',
    'WAITING_PO', 'ORDER_CONFIRMED', 'RECEIVED_AT_HQ', 'SHIPPED_TO_CLIENT',
    'RECEIVED_BY_CLIENT', 'READY_TO_INVOICE'
];

export default function QuotesPage() {
    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold">Parts Workflow Tracker</h1>

            <div className="space-y-4">
                {ORDERS.map(order => (
                    <div key={order.id} className="glass-card rounded-xl p-6">
                        <div className="mb-4 flex items-center justify-between">
                            <div>
                                <h3 className="font-bold text-lg">{order.machine}</h3>
                                <span className="text-sm text-slate-500">Order #{order.id}</span>
                            </div>
                            <div className="font-mono font-medium">{order.total}</div>
                        </div>

                        {/* Red/Green Dot visualizer */}
                        <div className="relative flex items-center justify-between">
                            {/* Progress Line */}
                            <div className="absolute left-0 top-1/2 h-1 w-full bg-slate-100 dark:bg-slate-800 -z-10" />

                            {STEPS.map((step, index) => {
                                const isCompleted = STEPS.indexOf(order.status as RequestStatus) >= index;
                                const isCurrent = order.status === step;

                                return (
                                    <div key={step} className="flex flex-col items-center gap-2">
                                        <div
                                            className={`h-4 w-4 rounded-full border-2 transition-all ${isCompleted
                                                    ? 'bg-brand-success border-brand-success scale-110' // Green Dot
                                                    : 'bg-white border-slate-300 dark:bg-slate-900'     // Empty Dot
                                                } ${isCurrent ? 'ring-4 ring-brand-success/20' : ''}`}
                                        />
                                        {/* Only show label for current or first/last to avoid clutter */}
                                        {(isCurrent || index === 0 || index === STEPS.length - 1) && (
                                            <span className="absolute mt-6 text-[10px] font-medium uppercase tracking-wider text-slate-500">
                                                {step.replace(/_/g, ' ')}
                                            </span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
