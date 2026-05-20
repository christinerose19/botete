import { useState } from 'react';
import { Search, Clock, Wrench, CheckCircle, User } from 'lucide-react';
import { StatusBadge } from '../../components/StatusBadge';

const repairHistory = [
  {
    id: 'R-1045',
    model: 'Honda CBR 600',
    problem: 'Engine oil change and brake inspection',
    status: 'In Progress' as const,
    date: '2026-05-18',
    estimatedCost: '₱150',
  },
  {
    id: 'R-1038',
    model: 'Honda CBR 600',
    problem: 'Chain replacement and tire change',
    status: 'Completed' as const,
    date: '2026-04-22',
    estimatedCost: '₱280',
  },
  {
    id: 'R-1029',
    model: 'Honda CBR 600',
    problem: 'Battery replacement',
    status: 'Completed' as const,
    date: '2026-03-15',
    estimatedCost: '₱120',
  },
];

export function CustomerDashboard() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRepairs = repairHistory.filter(
    (repair) =>
      repair.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repair.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      repair.problem.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const pendingRepairs = repairHistory.filter((r) => r.status === 'Pending' || r.status === 'In Progress');
  const completedRepairs = repairHistory.filter((r) => r.status === 'Completed');

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Repairs</h1>
        <p className="text-gray-600 mt-1">Track and manage your motorcycle repair jobs</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Active Repairs</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{pendingRepairs.length}</p>
            </div>
            <div className="bg-orange-500 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Completed</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{completedRepairs.length}</p>
            </div>
            <div className="bg-green-500 p-3 rounded-lg">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Repairs</p>
              <p className="text-3xl font-bold text-gray-900 mt-2">{repairHistory.length}</p>
            </div>
            <div className="bg-blue-500 p-3 rounded-lg">
              <Wrench className="w-6 h-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Current Repair Status */}
      {pendingRepairs.length > 0 && (
        <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-xl p-6 mb-8 border border-blue-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Current Repair Status</h2>
          {pendingRepairs.map((repair) => (
            <div key={repair.id} className="bg-white rounded-lg p-4 shadow-sm">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-bold text-gray-900">Job ID: {repair.id}</p>
                  <p className="text-sm text-gray-600">{repair.model}</p>
                </div>
                <StatusBadge status={repair.status} />
              </div>
              <p className="text-gray-700 mb-2">{repair.problem}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Estimated Cost: {repair.estimatedCost}</span>
                <span className="text-gray-600">Date: {repair.date}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Search */}
      <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100 mb-6">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search by Job ID, model, or problem..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1e3a8a] focus:border-transparent"
          />
        </div>
      </div>

      {/* Repair History */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="p-6 border-b border-gray-100">
          <h2 className="text-xl font-bold text-gray-900">Repair History</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {filteredRepairs.map((repair) => (
              <div
                key={repair.id}
                className="p-4 border border-gray-200 rounded-lg hover:border-[#1e3a8a] transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <p className="font-bold text-gray-900">{repair.id}</p>
                    <p className="text-sm text-gray-600">{repair.model}</p>
                  </div>
                  <StatusBadge status={repair.status} />
                </div>
                <p className="text-gray-700 mb-3">{repair.problem}</p>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600 font-medium">Cost: {repair.estimatedCost}</span>
                  <span className="text-gray-500">{repair.date}</span>
                </div>
              </div>
            ))}
          </div>

          {filteredRepairs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500">No repairs found matching your search.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
