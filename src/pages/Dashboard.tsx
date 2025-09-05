import React from 'react';
import { Users, DollarSign, ShoppingBag, TrendingUp, Activity } from 'lucide-react';
import Card from '../components/ui/Card';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';
import Badge from '../components/ui/Badge';

const Dashboard: React.FC = () => {
  const stats = [
    { name: 'Total Users', value: '2,651', change: '+12%', icon: Users, color: 'text-blue-600' },
    { name: 'Revenue', value: '$54,239', change: '+8.2%', icon: DollarSign, color: 'text-green-600' },
    { name: 'Orders', value: '1,429', change: '+4.3%', icon: ShoppingBag, color: 'text-purple-600' },
    { name: 'Growth', value: '23.1%', change: '+2.1%', icon: TrendingUp, color: 'text-orange-600' },
  ];

  const chartData = [
    { label: 'Jan', value: 1200 },
    { label: 'Feb', value: 1900 },
    { label: 'Mar', value: 1600 },
    { label: 'Apr', value: 2200 },
    { label: 'May', value: 1800 },
    { label: 'Jun', value: 2400 },
  ];

  const barData = [
    { label: 'Mon', value: 45 },
    { label: 'Tue', value: 67 },
    { label: 'Wed', value: 52 },
    { label: 'Thu', value: 89 },
    { label: 'Fri', value: 76 },
    { label: 'Sat', value: 34 },
    { label: 'Sun', value: 28 },
  ];

  const recentActivity = [
    { id: 1, user: 'John Doe', action: 'Updated project settings', time: '2 minutes ago', type: 'update' },
    { id: 2, user: 'Sarah Wilson', action: 'Created new task', time: '15 minutes ago', type: 'create' },
    { id: 3, user: 'Mike Johnson', action: 'Completed milestone', time: '1 hour ago', type: 'complete' },
    { id: 4, user: 'Emily Davis', action: 'Uploaded documents', time: '2 hours ago', type: 'upload' },
    { id: 5, user: 'Alex Chen', action: 'Invited team member', time: '4 hours ago', type: 'invite' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="mt-1 text-gray-600 dark:text-gray-400">
          Welcome back! Here's what's happening with your business today.
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-green-600 dark:text-green-400">{stat.change}</p>
              </div>
              <div className={`p-3 rounded-lg bg-gray-100 dark:bg-gray-700 ${stat.color}`}>
                <stat.icon size={24} />
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Revenue Trend
          </h3>
          <LineChart data={chartData} height={250} />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Weekly Activity
          </h3>
          <BarChart data={barData} height={250} />
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Recent Activity
            </h3>
            <Badge variant="secondary">
              <Activity size={12} className="mr-1" />
              Live
            </Badge>
          </div>
          
          <div className="space-y-4">
            {recentActivity.map((activity) => (
              <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <div className="w-2 h-2 rounded-full bg-blue-500 mt-2 flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 dark:text-white">
                    <span className="font-medium">{activity.user}</span> {activity.action}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h3>
          <div className="space-y-3">
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center">
                <Users size={20} className="text-blue-600 mr-3" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Add New User</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center">
                <ShoppingBag size={20} className="text-green-600 mr-3" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">Create Order</span>
              </div>
            </button>
            <button className="w-full text-left p-3 rounded-lg border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="flex items-center">
                <TrendingUp size={20} className="text-purple-600 mr-3" />
                <span className="text-sm font-medium text-gray-900 dark:text-white">View Reports</span>
              </div>
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;