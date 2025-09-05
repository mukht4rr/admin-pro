import React, { useState } from 'react';
import { Download, Filter, Calendar, TrendingUp, Users, DollarSign, ShoppingBag } from 'lucide-react';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';
import LineChart from '../components/charts/LineChart';
import BarChart from '../components/charts/BarChart';
import PieChart from '../components/charts/PieChart';
import Badge from '../components/ui/Badge';

const Analytics: React.FC = () => {
  const [dateRange, setDateRange] = useState('30d');

  const metrics = [
    { name: 'Page Views', value: '45,230', change: '+12.5%', trend: 'up' },
    { name: 'Unique Visitors', value: '12,450', change: '+8.2%', trend: 'up' },
    { name: 'Bounce Rate', value: '24.3%', change: '-2.1%', trend: 'down' },
    { name: 'Avg. Session', value: '3m 24s', change: '+5.7%', trend: 'up' },
  ];

  const revenueData = [
    { label: 'Jan', value: 12000 },
    { label: 'Feb', value: 19000 },
    { label: 'Mar', value: 16000 },
    { label: 'Apr', value: 22000 },
    { label: 'May', value: 18000 },
    { label: 'Jun', value: 24000 },
    { label: 'Jul', value: 28000 },
  ];

  const trafficData = [
    { label: 'Mon', value: 145 },
    { label: 'Tue', value: 167 },
    { label: 'Wed', value: 152 },
    { label: 'Thu', value: 189 },
    { label: 'Fri', value: 176 },
    { label: 'Sat', value: 134 },
    { label: 'Sun', value: 128 },
  ];

  const sourceData = [
    { label: 'Direct', value: 45, color: '#3B82F6' },
    { label: 'Social Media', value: 30, color: '#10B981' },
    { label: 'Search Engines', value: 15, color: '#F59E0B' },
    { label: 'Email', value: 10, color: '#EF4444' },
  ];

  const topPages = [
    { page: '/dashboard', views: 12450, bounce: '23%', conversion: '4.2%' },
    { page: '/products', views: 8320, bounce: '31%', conversion: '3.8%' },
    { page: '/pricing', views: 6890, bounce: '28%', conversion: '6.1%' },
    { page: '/about', views: 4560, bounce: '35%', conversion: '2.9%' },
    { page: '/contact', views: 3210, bounce: '42%', conversion: '8.7%' },
  ];

  const exportData = (format: 'csv' | 'pdf') => {
    // Mock export functionality
    console.log(`Exporting data as ${format}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h1>
          <p className="mt-1 text-gray-600 dark:text-gray-400">
            Track your performance and gain insights
          </p>
        </div>
        
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 3 months</option>
            <option value="1y">Last year</option>
          </select>
          
          <Button variant="outline" size="sm">
            <Filter size={16} className="mr-2" />
            Filters
          </Button>
          
          <Button variant="outline" size="sm" onClick={() => exportData('csv')}>
            <Download size={16} className="mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric, index) => (
          <Card key={index} className="hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 dark:text-gray-400">{metric.name}</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{metric.value}</p>
                <div className="flex items-center mt-1">
                  <TrendingUp 
                    size={14} 
                    className={`mr-1 ${metric.trend === 'up' ? 'text-green-500' : 'text-red-500'} ${
                      metric.trend === 'down' ? 'transform rotate-180' : ''
                    }`} 
                  />
                  <span className={`text-sm ${metric.trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
                    {metric.change}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Revenue Overview
            </h3>
            <Badge variant="success">+15.3% vs last period</Badge>
          </div>
          <LineChart data={revenueData} height={300} color="#10B981" />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Daily Traffic
          </h3>
          <BarChart data={trafficData} height={300} color="#3B82F6" />
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Traffic Sources */}
        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Traffic Sources
          </h3>
          <PieChart data={sourceData} size={250} />
        </Card>

        {/* Top Pages */}
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            Top Pages
          </h3>
          
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="text-left text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                  <th className="pb-3">Page</th>
                  <th className="pb-3">Views</th>
                  <th className="pb-3">Bounce Rate</th>
                  <th className="pb-3">Conversion</th>
                </tr>
              </thead>
              <tbody className="space-y-2">
                {topPages.map((page, index) => (
                  <tr key={index} className="border-b border-gray-100 dark:border-gray-700">
                    <td className="py-3">
                      <code className="text-sm bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded">
                        {page.page}
                      </code>
                    </td>
                    <td className="py-3 text-sm text-gray-900 dark:text-white">
                      {page.views.toLocaleString()}
                    </td>
                    <td className="py-3">
                      <Badge variant={parseInt(page.bounce) < 30 ? 'success' : 'warning'} size="sm">
                        {page.bounce}
                      </Badge>
                    </td>
                    <td className="py-3">
                      <Badge variant="primary" size="sm">
                        {page.conversion}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Analytics;