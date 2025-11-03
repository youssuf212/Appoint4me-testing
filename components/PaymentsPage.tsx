import React, { useState, useMemo } from 'react';
import GlassCard from './common/GlassCard';
import { DollarSignIcon, ExportIcon, PaymentsIcon } from '../constants';
import type { Transaction } from '../types';
import { useToast } from '../contexts/ToastContext';

const StatCard: React.FC<{ title: string; value: string; icon: React.ElementType }> = ({ title, value, icon: Icon }) => (
    <GlassCard>
        <div className="flex items-center">
            <div className="p-3 bg-blue-500/20 rounded-lg mr-4">
                <Icon className="w-6 h-6 text-blue-400" />
            </div>
            <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{title}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{value}</p>
            </div>
        </div>
    </GlassCard>
);

const TransactionStatus: React.FC<{ status: Transaction['status'] }> = ({ status }) => {
    const baseClasses = "px-2 py-1 text-xs font-semibold rounded-full";
    const statusClasses = {
        Completed: "bg-green-500/20 text-green-700 dark:text-green-300",
        Pending: "bg-yellow-500/20 text-yellow-700 dark:text-yellow-300",
        Failed: "bg-red-500/20 text-red-700 dark:text-red-300",
    };
    return <span className={`${baseClasses} ${statusClasses[status]}`}>{status}</span>;
};

const PayoutMethod: React.FC<{name: string, description: string, logo: string}> = ({ name, description, logo }) => (
    <div className="p-4 bg-black/5 dark:bg-white/5 rounded-lg flex items-center justify-between">
        <div className="flex items-center">
            <img src={logo} alt={`${name} logo`} className="h-10 w-16 object-contain mr-4"/>
            <div>
                <h3 className="font-bold text-gray-900 dark:text-white">{name}</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
            </div>
        </div>
        <button className="bg-white/10 dark:bg-black/10 hover:bg-white/20 dark:hover:bg-black/20 text-gray-900 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 text-sm">
            Configure
        </button>
    </div>
);

interface PaymentsPageProps {
    transactions: Transaction[];
}

const PaymentsPage: React.FC<PaymentsPageProps> = ({ transactions }) => {
    const [statusFilter, setStatusFilter] = useState<'All' | Transaction['status']>('All');
    const { addToast } = useToast();

    const filteredTransactions = useMemo(() => {
        if (statusFilter === 'All') return transactions;
        return transactions.filter(tx => tx.status === statusFilter);
    }, [transactions, statusFilter]);

    const handleExportCSV = () => {
        const headers = ['id', 'clientName', 'amount', 'date', 'status'];
        const csvContent = "data:text/csv;charset=utf-8," 
            + headers.join(",") + "\n"
            + filteredTransactions.map(tx => headers.map(header => `"${tx[header as keyof Transaction]}"`).join(",")).join("\n");
        
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "transactions.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        addToast("Transaction data exported.", "info");
    }

    return (
        <div className="space-y-8">
             <div className="flex justify-between items-center gap-4 flex-wrap">
                <div>
                    <h1 className="text-4xl font-bold text-gray-900 dark:text-white">Payments</h1>
                    <p className="text-gray-500 dark:text-gray-400 mt-1">Track your revenue and manage payouts.</p>
                </div>
                <button onClick={handleExportCSV} className="bg-white/10 hover:bg-white/20 text-gray-800 dark:text-white font-semibold py-2 px-4 rounded-lg transition-all duration-300 flex items-center gap-2">
                    <ExportIcon className="w-5 h-5"/>
                    Export CSV
                </button>
            </div>


            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Revenue" value="$12,850" icon={DollarSignIcon} />
                <StatCard title="This Month" value="$2,450" icon={DollarSignIcon} />
                <StatCard title="Pending Payout" value="$800" icon={DollarSignIcon} />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <GlassCard>
                         <div className="flex justify-between items-center mb-4 flex-wrap gap-4">
                            <h2 className="text-xl font-bold text-gray-900 dark:text-white">Transaction History</h2>
                            <div className="flex items-center gap-2 bg-black/5 dark:bg-white/5 p-1 rounded-lg">
                                {(['All', 'Completed', 'Pending', 'Failed'] as const).map(status => (
                                    <button key={status} onClick={() => setStatusFilter(status)} className={`px-3 py-1 text-sm font-semibold rounded-md transition-colors duration-200 ${statusFilter === status ? 'bg-white dark:bg-gray-700 shadow' : 'text-gray-500 hover:text-gray-800 dark:hover:text-white'}`}>
                                        {status}
                                    </button>
                                ))}
                            </div>
                         </div>
                        <div className="overflow-x-auto">
                           {filteredTransactions.length > 0 ? (
                             <table className="w-full text-left">
                                <thead>
                                    <tr className="border-b border-black/10 dark:border-white/10">
                                        <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Client</th>
                                        <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Amount</th>
                                        <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400">Date</th>
                                        <th className="p-4 text-sm font-semibold text-gray-500 dark:text-gray-400 text-right">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredTransactions.map(tx => (
                                        <tr key={tx.id} className="border-b border-black/5 dark:border-white/5 last:border-b-0">
                                            <td className="p-4 font-semibold text-gray-900 dark:text-white">{tx.clientName}</td>
                                            <td className="p-4 text-gray-600 dark:text-gray-300 font-bold">${tx.amount.toFixed(2)}</td>
                                            <td className="p-4 text-gray-600 dark:text-gray-300">{tx.date}</td>
                                            <td className="p-4 text-right"><TransactionStatus status={tx.status} /></td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                           ) : (
                               <div className="text-center py-16">
                                    <PaymentsIcon className="w-16 h-16 text-gray-400 dark:text-gray-500 mx-auto mb-4" />
                                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">No Transactions Found</h3>
                                    <p className="text-gray-500 dark:text-gray-400 mt-1">Transactions for the selected filter will appear here.</p>
                                </div>
                           )}
                        </div>
                    </GlassCard>
                </div>
                <div>
                     <GlassCard>
                        <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Payout Methods</h2>
                        <div className="space-y-4">
                            <PayoutMethod name="Stripe" description="Active for card payments" logo="https://js.stripe.com/v3/fingerprinted/img/logo-animation-v5-e2d75d436a5351798f244101e4854593.svg" />
                            <PayoutMethod name="PayPal" description="Connect your PayPal account" logo="https://www.paypalobjects.com/images/shared/developer/logo/PP_Dev_Logo_Horizontal_01_outline.svg" />
                             <PayoutMethod name="Venmo" description="Connect your Venmo account" logo="https://s3.amazonaws.com/venmo/venmo-logo-blue.svg" />
                        </div>
                    </GlassCard>
                </div>
            </div>
        </div>
    );
};

export default PaymentsPage;
