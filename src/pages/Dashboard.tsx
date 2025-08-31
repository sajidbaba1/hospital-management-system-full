import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import Loading from '../components/common/Loading';
import {
  UsersIcon,
  CalendarIcon,
  UserCircleIcon,
  ClockIcon,
  ChartBarIcon,
  BanknotesIcon,
} from '@heroicons/react/24/outline';

// Mock data for dashboard stats
const mockStats = [
  { id: 1, name: 'Total Patients', value: 1254, icon: UsersIcon, color: 'bg-blue-500' },
  { id: 2, name: 'Appointments Today', value: 42, icon: CalendarIcon, color: 'bg-green-500' },
  { id: 3, name: 'Active Doctors', value: 28, icon: UserCircleIcon, color: 'bg-purple-500' },
  { id: 4, name: 'Pending Appointments', value: 15, icon: ClockIcon, color: 'bg-yellow-500' },
];

// Mock data for recent patients
const mockRecentPatients = [
  { id: 1, name: 'Jane Cooper', age: 32, date: '2023-06-15', status: 'Completed', condition: 'Stable' },
  { id: 2, name: 'Robert Fox', age: 45, date: '2023-06-15', status: 'Scheduled', condition: 'Critical' },
  { id: 3, name: 'Emily Wilson', age: 28, date: '2023-06-14', status: 'Completed', condition: 'Stable' },
  { id: 4, name: 'Michael Brown', age: 52, date: '2023-06-14', status: 'Cancelled', condition: 'Stable' },
  { id: 5, name: 'Sarah Taylor', age: 37, date: '2023-06-13', status: 'Completed', condition: 'Improving' },
];

// Mock data for upcoming appointments
const mockUpcomingAppointments = [
  { id: 1, patient: 'Jane Cooper', doctor: 'Dr. Smith', time: '09:00 AM', date: '2023-06-16', type: 'Check-up' },
  { id: 2, patient: 'Robert Fox', doctor: 'Dr. Johnson', time: '10:30 AM', date: '2023-06-16', type: 'Follow-up' },
  { id: 3, patient: 'Emily Wilson', doctor: 'Dr. Williams', time: '02:15 PM', date: '2023-06-16', type: 'Consultation' },
  { id: 4, patient: 'Michael Brown', doctor: 'Dr. Davis', time: '11:45 AM', date: '2023-06-17', type: 'Check-up' },
];

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate data loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return <Loading fullScreen text="Loading dashboard..." />;
  }

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome back, {user?.name || 'User'}!</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {mockStats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.id} className="transform transition-all hover:scale-105">
              <div className="flex items-center">
                <div className={`p-3 rounded-full ${stat.color} text-white mr-4`}>
                  <Icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                  <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Patients */}
        <div className="lg:col-span-2">
          <Card title="Recent Patients">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Age
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Condition
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {mockRecentPatients.map((patient) => (
                    <tr key={patient.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-gray-900">{patient.name}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{patient.age}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-500">{patient.date}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            patient.status === 'Completed'
                              ? 'bg-green-100 text-green-800'
                              : patient.status === 'Scheduled'
                              ? 'bg-blue-100 text-blue-800'
                              : 'bg-red-100 text-red-800'
                          }`}
                        >
                          {patient.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                            patient.condition === 'Stable'
                              ? 'bg-green-100 text-green-800'
                              : patient.condition === 'Critical'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-yellow-100 text-yellow-800'
                          }`}
                        >
                          {patient.condition}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Upcoming Appointments */}
        <div>
          <Card title="Upcoming Appointments">
            <div className="space-y-4">
              {mockUpcomingAppointments.map((appointment) => (
                <div key={appointment.id} className="border-b border-gray-200 pb-4 last:border-0 last:pb-0">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-sm font-medium text-gray-900">{appointment.patient}</h4>
                      <p className="text-xs text-gray-500">{appointment.doctor}</p>
                    </div>
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {appointment.type}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center text-xs text-gray-500">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    {appointment.date}
                    <ClockIcon className="h-4 w-4 ml-3 mr-1" />
                    {appointment.time}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-center">
              <button className="text-sm text-primary-600 hover:text-primary-800 font-medium">
                View All Appointments
              </button>
            </div>
          </Card>
        </div>
      </div>

      {/* Revenue and Activity Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
        <Card title="Revenue Overview" className="h-80">
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <ChartBarIcon className="h-16 w-16 text-gray-300 mx-auto" />
              <p className="mt-2 text-sm text-gray-500">Revenue chart will be displayed here</p>
            </div>
          </div>
        </Card>

        <Card title="Recent Activity" className="h-80">
          <div className="space-y-4">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-green-100 rounded-full p-2">
                <UsersIcon className="h-5 w-5 text-green-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">New patient registered</p>
                <p className="text-xs text-gray-500">Sarah Johnson - 2 hours ago</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-blue-100 rounded-full p-2">
                <CalendarIcon className="h-5 w-5 text-blue-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Appointment rescheduled</p>
                <p className="text-xs text-gray-500">Robert Fox - 3 hours ago</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-purple-100 rounded-full p-2">
                <BanknotesIcon className="h-5 w-5 text-purple-600" />
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">Payment received</p>
                <p className="text-xs text-gray-500">Invoice #12345 - 5 hours ago</p>
              </div>
            </div>
          </div>
          <div className="mt-4 text-center">
            <button className="text-sm text-primary-600 hover:text-primary-800 font-medium">
              View All Activity
            </button>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;