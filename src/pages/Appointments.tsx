import React, { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon, CalendarIcon } from '@heroicons/react/24/outline';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Pagination from '../components/common/Pagination';

// Mock appointment data
const mockAppointments = [
  {
    id: '1',
    patientName: 'Jane Cooper',
    patientId: 'P-1001',
    doctorName: 'Dr. Smith',
    doctorId: 'D-101',
    department: 'Cardiology',
    date: '2023-06-20',
    time: '09:00 AM',
    status: 'Scheduled',
    type: 'Check-up',
  },
  {
    id: '2',
    patientName: 'Robert Fox',
    patientId: 'P-1002',
    doctorName: 'Dr. Johnson',
    doctorId: 'D-102',
    department: 'Neurology',
    date: '2023-06-20',
    time: '10:30 AM',
    status: 'Confirmed',
    type: 'Follow-up',
  },
  {
    id: '3',
    patientName: 'Emily Wilson',
    patientId: 'P-1003',
    doctorName: 'Dr. Williams',
    doctorId: 'D-103',
    department: 'Dermatology',
    date: '2023-06-21',
    time: '02:15 PM',
    status: 'Scheduled',
    type: 'Consultation',
  },
  {
    id: '4',
    patientName: 'Michael Brown',
    patientId: 'P-1004',
    doctorName: 'Dr. Davis',
    doctorId: 'D-104',
    department: 'Orthopedics',
    date: '2023-06-21',
    time: '11:45 AM',
    status: 'Cancelled',
    type: 'Check-up',
  },
  {
    id: '5',
    patientName: 'Sarah Taylor',
    patientId: 'P-1005',
    doctorName: 'Dr. Miller',
    doctorId: 'D-105',
    department: 'Ophthalmology',
    date: '2023-06-22',
    time: '03:30 PM',
    status: 'Completed',
    type: 'Surgery',
  },
];

// Mock doctors data for dropdown
const mockDoctors = [
  { id: 'D-101', name: 'Dr. Smith', department: 'Cardiology' },
  { id: 'D-102', name: 'Dr. Johnson', department: 'Neurology' },
  { id: 'D-103', name: 'Dr. Williams', department: 'Dermatology' },
  { id: 'D-104', name: 'Dr. Davis', department: 'Orthopedics' },
  { id: 'D-105', name: 'Dr. Miller', department: 'Ophthalmology' },
];

// Mock patients data for dropdown
const mockPatients = [
  { id: 'P-1001', name: 'Jane Cooper' },
  { id: 'P-1002', name: 'Robert Fox' },
  { id: 'P-1003', name: 'Emily Wilson' },
  { id: 'P-1004', name: 'Michael Brown' },
  { id: 'P-1005', name: 'Sarah Taylor' },
];

const Appointments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<any>(null);
  const [newAppointment, setNewAppointment] = useState({
    patientId: '',
    doctorId: '',
    date: '',
    time: '',
    type: '',
    notes: '',
  });

  // Filter appointments based on search term
  const filteredAppointments = mockAppointments.filter(
    (appointment) =>
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.type.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const appointmentsPerPage = 5;
  const totalPages = Math.ceil(filteredAppointments.length / appointmentsPerPage);
  const currentAppointments = filteredAppointments.slice(
    (currentPage - 1) * appointmentsPerPage,
    currentPage * appointmentsPerPage
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewAppointment({ ...newAppointment, [name]: value });
  };

  const handleAddAppointment = () => {
    // In a real app, this would call an API to add the appointment
    console.log('Adding new appointment:', newAppointment);
    setIsAddModalOpen(false);
    setNewAppointment({
      patientId: '',
      doctorId: '',
      date: '',
      time: '',
      type: '',
      notes: '',
    });
  };

  const handleViewAppointment = (appointment: any) => {
    setSelectedAppointment(appointment);
    setIsViewModalOpen(true);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Scheduled':
        return 'primary';
      case 'Confirmed':
        return 'success';
      case 'Completed':
        return 'info';
      case 'Cancelled':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  type AppointmentType = typeof mockAppointments[0];

  const columns = [
    { header: 'Patient', accessor: 'patientName' as keyof AppointmentType },
    { header: 'Doctor', accessor: 'doctorName' as keyof AppointmentType },
    { header: 'Department', accessor: 'department' as keyof AppointmentType },
    {
      header: 'Date & Time',
      accessor: 'date' as keyof AppointmentType,
      cell: (value: string, row: AppointmentType) => (
        <div>
          <div>{value}</div>
          <div className="text-xs text-gray-500">{row.time}</div>
        </div>
      ),
    },
    {
      header: 'Type',
      accessor: 'type' as keyof AppointmentType,
    },
    {
      header: 'Status',
      accessor: 'status' as keyof AppointmentType,
      cell: (value: string) => (
        <Badge
          variant={getStatusBadgeVariant(value)}
          size="sm"
        >
          {value}
        </Badge>
      ),
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof AppointmentType,
      cell: (_: string, row: AppointmentType) => (
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleViewAppointment(row)}
          >
            View
          </Button>
          <Button
            variant="outline"
            size="sm"
          >
            Edit
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Appointments</h1>
          <p className="text-gray-600 mt-1">Manage patient appointments and schedules</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button
            variant="primary"
            icon={<PlusIcon className="h-5 w-5 mr-1" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            New Appointment
          </Button>
        </div>
      </div>

      <Card>
        <div className="mb-4">
          <div className="relative rounded-md shadow-sm max-w-md">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
            </div>
            <input
              type="text"
              className="focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-md"
              placeholder="Search appointments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Table
          columns={columns}
          data={currentAppointments}
          emptyMessage="No appointments found"
        />

        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>

      {/* Add Appointment Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Schedule New Appointment"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddAppointment}>
              Schedule Appointment
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Patient
            </label>
            <select
              name="patientId"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newAppointment.patientId}
              onChange={handleInputChange}
              required
            >
              <option value="">Select patient</option>
              {mockPatients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Doctor
            </label>
            <select
              name="doctorId"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newAppointment.doctorId}
              onChange={handleInputChange}
              required
            >
              <option value="">Select doctor</option>
              {mockDoctors.map((doctor) => (
                <option key={doctor.id} value={doctor.id}>
                  {doctor.name} - {doctor.department}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Date"
            name="date"
            type="date"
            value={newAppointment.date}
            onChange={handleInputChange}
            required
          />

          <Input
            label="Time"
            name="time"
            type="time"
            value={newAppointment.time}
            onChange={handleInputChange}
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Appointment Type
            </label>
            <select
              name="type"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newAppointment.type}
              onChange={handleInputChange}
              required
            >
              <option value="">Select type</option>
              <option value="Check-up">Check-up</option>
              <option value="Follow-up">Follow-up</option>
              <option value="Consultation">Consultation</option>
              <option value="Surgery">Surgery</option>
              <option value="Emergency">Emergency</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              name="notes"
              rows={3}
              className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder="Add any additional notes or instructions"
              value={newAppointment.notes}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </Modal>

      {/* View Appointment Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Appointment Details"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary">
              Print Details
            </Button>
          </div>
        }
      >
        {selectedAppointment && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-gray-200 pb-4">
              <div>
                <h3 className="text-lg font-medium text-gray-900">Appointment #{selectedAppointment.id}</h3>
                <div className="mt-1 flex items-center">
                  <Badge
                    variant={getStatusBadgeVariant(selectedAppointment.status)}
                    size="sm"
                  >
                    {selectedAppointment.status}
                  </Badge>
                  <span className="ml-2 text-sm text-gray-500">{selectedAppointment.type}</span>
                </div>
              </div>
              <div className="flex items-center text-sm text-gray-500">
                <CalendarIcon className="h-5 w-5 mr-1 text-gray-400" />
                <span>
                  {selectedAppointment.date} at {selectedAppointment.time}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-sm font-medium text-gray-500">Patient Information</h4>
                <div className="mt-2 space-y-2">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Name:</span> {selectedAppointment.patientName}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">ID:</span> {selectedAppointment.patientId}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500">Doctor Information</h4>
                <div className="mt-2 space-y-2">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Name:</span> {selectedAppointment.doctorName}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Department:</span> {selectedAppointment.department}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-500">Appointment Notes</h4>
              <div className="mt-2 p-3 bg-gray-50 rounded-md">
                <p className="text-sm text-gray-700">
                  {selectedAppointment.notes || 'No notes available for this appointment.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Appointments;