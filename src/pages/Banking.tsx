import React, { useState } from 'react';
import { Wallet, ArrowRightLeft, Receipt, FileText, Link as LinkIcon, Building2 } from 'lucide-react';

interface Transaction {
  id: number;
  type: 'credit' | 'debit';
  amount: number;
  description: string;
  date: string;
}

interface Service {
  id: number;
  name: string;
  description: string;
  icon: React.ElementType;
}

const transactions: Transaction[] = [
  {
    id: 1,
    type: 'credit',
    amount: 5000,
    description: 'PMKISAN Installment',
    date: '2025-03-15'
  },
  {
    id: 2,
    type: 'debit',
    amount: 1200,
    description: 'Electricity Bill Payment',
    date: '2025-03-14'
  },
  {
    id: 3,
    type: 'credit',
    amount: 3000,
    description: 'DBT Scheme Credit',
    date: '2025-03-12'
  },
  {
    id: 4,
    type: 'debit',
    amount: 800,
    description: 'Mobile Recharge',
    date: '2025-03-10'
  }
];

const services: Service[] = [
  {
    id: 1,
    name: 'Money Transfer',
    description: 'Send money to any bank account',
    icon: ArrowRightLeft
  },
  {
    id: 2,
    name: 'Bill Payments',
    description: 'Pay utility bills and recharges',
    icon: Receipt
  },
  {
    id: 3,
    name: 'Aadhaar Linking',
    description: 'Link your Aadhaar with bank account',
    icon: LinkIcon
  },
  {
    id: 4,
    name: 'Bank Services',
    description: 'Apply for loans and other services',
    icon: Building2
  }
];

export function Banking() {
  const [activeTab, setActiveTab] = useState<'overview' | 'transactions' | 'services'>('overview');
  const balance = 15750;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR'
    }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Banking Services</h1>
        <p className="mt-1 text-gray-500">Manage your finances and banking services</p>
      </div>

      {/* Account Overview Card */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="p-6 bg-green-600">
          <div className="flex items-center justify-between text-white">
            <div>
              <p className="text-sm opacity-80">Available Balance</p>
              <p className="text-3xl font-bold mt-1">{formatCurrency(balance)}</p>
            </div>
            <Wallet className="w-12 h-12 opacity-80" />
          </div>
        </div>
        <div className="px-6 py-4">
          <div className="flex space-x-4 text-sm">
            <button className="text-green-600 font-medium">View Statement</button>
            <button className="text-green-600 font-medium">Download Passbook</button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {(['overview', 'transactions', 'services'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`
                py-4 px-1 border-b-2 font-medium text-sm
                ${activeTab === tab
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'}
              `}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Sections */}
      <div className="space-y-6">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Quick Actions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium mb-4">Quick Actions</h2>
              <div className="grid grid-cols-2 gap-4">
                {services.map((service) => (
                  <button
                    key={service.id}
                    className="p-4 border rounded-lg hover:border-green-600 hover:text-green-600 transition-colors"
                  >
                    <service.icon className="w-6 h-6 mb-2" />
                    <p className="font-medium">{service.name}</p>
                  </button>
                ))}
              </div>
            </div>

            {/* Recent Transactions */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-medium mb-4">Recent Transactions</h2>
              <div className="space-y-4">
                {transactions.slice(0, 3).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                    <p className={`font-medium ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'transactions' && (
          <div className="bg-white rounded-lg shadow overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-medium">Transaction History</h2>
            </div>
            <div className="divide-y divide-gray-200">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium">{transaction.description}</p>
                      <p className="text-sm text-gray-500">{transaction.date}</p>
                    </div>
                    <p className={`font-medium ${
                      transaction.type === 'credit' ? 'text-green-600' : 'text-red-600'
                    }`}>
                      {transaction.type === 'credit' ? '+' : '-'}
                      {formatCurrency(transaction.amount)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => (
              <div key={service.id} className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                    <service.icon className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900">{service.name}</h3>
                    <p className="text-sm text-gray-500">{service.description}</p>
                  </div>
                </div>
                <button className="mt-4 w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                  Access Service
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}