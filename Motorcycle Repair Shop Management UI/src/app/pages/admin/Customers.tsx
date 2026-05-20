import { useState } from 'react';
import { Search } from 'lucide-react';

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  motorcycle: string;
  totalRepairs: number;
  lastVisit: string;
}

const customersData: Customer[] = [
  { id: 'C-001', name: 'John Smith', email: 'john@example.com', phone: '(555) 123-4567', motorcycle: 'XRM 125', totalRepairs: 8, lastVisit: '2026-05-18' },
  { id: 'C-002', name: 'Sarah Johnson', email: 'sarah@example.com', phone: '(555) 234-5678', motorcycle: 'Raider fi 150', totalRepairs: 5, lastVisit: '2026-05-17' },
  { id: 'C-003', name: 'Mike Williams', email: 'mike@example.com', phone: '(555) 345-6789', motorcycle: 'Rusi 150', totalRepairs: 12, lastVisit: '2026-05-16' },
  { id: 'C-004', name: 'Emma Davis', email: 'emma@example.com', phone: '(555) 456-7890', motorcycle: 'Honda Click', totalRepairs: 6, lastVisit: '2026-05-15' },
  { id: 'C-005', name: 'Tom Anderson', email: 'tom@example.com', phone: '(555) 567-8901', motorcycle: 'Raider R150 Carb', totalRepairs: 9, lastVisit: '2026-05-14' },
  { id: 'C-006', name: 'Lisa Brown', email: 'lisa@example.com', phone: '(555) 678-9012', motorcycle: 'Mio i125', totalRepairs: 4, lastVisit: '2026-05-10' },
  { id: 'C-007', name: 'David Wilson', email: 'david@example.com', phone: '(555) 789-0123', motorcycle: 'Skygo', totalRepairs: 15, lastVisit: '2026-05-08' },
];

export function Customers() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredCustomers = customersData.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.phone.includes(searchQuery) ||
      customer.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
        <p className="text-gray-600 mt-1">View and manage customer information</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <p className="text-gray-600 text-sm">Total Customers</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">{customersData.length}</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <p className="text-gray-600 text-sm">Active This Month</p>
          <p className="text-3xl font-bold text-green-600 mt-2">5</p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <p className="text-gray-600 text-sm">Total Repairs</p>
          <p className="text-3xl font-bold text-gray-900 mt-2">
            {customersData.reduce((sum, c) => sum + c.totalRepairs, 0)}
          </p>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by name, email, phone, or customer ID..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent"
          />
        </div>
      </div>

      {/* Customers Table */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer ID</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Phone</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Motorcycle</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Repairs</th>
                <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Visit</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCustomers.map((customer) => (
                <tr key={customer.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{customer.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-900">{customer.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">{customer.email}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">{customer.phone}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">{customer.motorcycle}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">{customer.totalRepairs}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-gray-700">{customer.lastVisit}</td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredCustomers.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No customers found.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
