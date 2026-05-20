import { Wrench, Clock, CheckCircle, AlertTriangle, DollarSign, Package } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { StatusBadge } from '../../components/StatusBadge';

const statsData = [
  { label: 'Total Repair Jobs', value: '156', icon: Wrench, color: 'bg-blue-500' },
  { label: 'Pending Repairs', value: '23', icon: Clock, color: 'bg-orange-500' },
  { label: 'Completed Repairs', value: '98', icon: CheckCircle, color: 'bg-green-500' },
  { label: 'Low Stock Items', value: '8', icon: AlertTriangle, color: 'bg-red-500' },
];

const monthlyData = [
  { month: 'Jan', jobs: 45 },
  { month: 'Feb', jobs: 52 },
  { month: 'Mar', jobs: 48 },
  { month: 'Apr', jobs: 61 },
  { month: 'May', jobs: 55 },
  { month: 'Jun', jobs: 68 },
];

const statusData = [
  { name: 'Pending', value: 23, color: '#fb923c' },
  { name: 'In Progress', value: 35, color: '#3b82f6' },
  { name: 'Completed', value: 98, color: '#22c55e' },
];

const recentRepairs = [
  { id: 'R-1045', customer: 'John Smith', model: 'XRM 125', status: 'In Progress' as const, date: '2026-05-18' },
  { id: 'R-1044', customer: 'Sarah Johnson', model: 'Raider fi 150', status: 'Pending' as const, date: '2026-05-17' },
  { id: 'R-1043', customer: 'Mike Williams', model: 'Rusi 150', status: 'Completed' as const, date: '2026-05-16' },
  { id: 'R-1042', customer: 'Emma Davis', model: 'Honda Click', status: 'Completed' as const, date: '2026-05-15' },
];

const lowStockItems = [
  { name: 'Engine Oil', quantity: 5, status: 'Low Stock' as const },
  { name: 'Brake Pads', quantity: 3, status: 'Low Stock' as const },
  { name: 'Chain Lubricant', quantity: 7, status: 'Low Stock' as const },
];

export function AdminDashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back! Here's what's happening today.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {statsData.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                </div>
                <div className={`${stat.color} p-3 rounded-lg`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Monthly Repairs Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Monthly Repair Jobs</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="jobs" fill="#1e3a8a" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Distribution */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Repair Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                paddingAngle={5}
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-4">
            {statusData.map((item) => (
              <div key={item.name} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                <span className="text-sm text-gray-600">
                  {item.name} ({item.value})
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Repairs */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Repairs</h3>
          <div className="space-y-4">
            {recentRepairs.map((repair) => (
              <div key={repair.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">{repair.id}</p>
                  <p className="text-sm text-gray-600">{repair.customer}</p>
                  <p className="text-xs text-gray-500 mt-1">{repair.model}</p>
                </div>
                <div className="text-right">
                  <StatusBadge status={repair.status} />
                  <p className="text-xs text-gray-500 mt-2">{repair.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
          <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Package className="w-5 h-5 text-red-500" />
            Low Stock Alerts
          </h3>
          <div className="space-y-4">
            {lowStockItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-red-50 rounded-lg border border-red-100">
                <div>
                  <p className="font-medium text-gray-900">{item.name}</p>
                  <p className="text-sm text-gray-600">Quantity: {item.quantity}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
