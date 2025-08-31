import React, { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Pagination from '../components/common/Pagination';

// Mock patient data
const mockPatients = [
  {
    id: '1',
    name: 'Jane Cooper',
    email: 'jane.cooper@example.com',
    phone: '(555) 123-4567',
    age: 32,
    gender: 'Female',
    bloodType: 'A+',
    status: 'Active',
    lastVisit: '2023-06-10',
  },
  {
    id: '2',
    name: 'Robert Fox',
    email: 'robert.fox@example.com',
    phone: '(555) 234-5678',
    age: 45,
    gender: 'Male',
    bloodType: 'O-',
    status: 'Active',
    lastVisit: '2023-06-08',
  },
  {
    id: '3',
    name: 'Emily Wilson',
    email: 'emily.wilson@example.com',
    phone: '(555) 345-6789',
    age: 28,
    gender: 'Female',
    bloodType: 'B+',
    status: 'Inactive',
    lastVisit: '2023-05-20',
  },
  {
    id: '4',
    name: 'Michael Brown',
    email: 'michael.brown@example.com',
    phone: '(555) 456-7890',
    age: 52,
    gender: 'Male',
    bloodType: 'AB+',
    status: 'Active',
    lastVisit: '2023-06-12',
  },
  {
    id: '5',
    name: 'Sarah Taylor',
    email: 'sarah.taylor@example.com',
    phone: '(555) 567-8901',
    age: 37,
    gender: 'Female',
    bloodType: 'A-',
    status: 'Active',
    lastVisit: '2023-06-05',
  },
];

const Patients: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<typeof mockPatients[0] | null>(null);
  const [newPatient, setNewPatient] = useState({
    name: '',
    email: '',
    phone: '',
    age: '',
    gender: '',
    bloodType: '',
  });

  // Filter patients based on search term
  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm)
  );

  const patientsPerPage = 5;
  const totalPages = Math.ceil(filteredPatients.length / patientsPerPage);
  const currentPatients = filteredPatients.slice(
    (currentPage - 1) * patientsPerPage,
    currentPage * patientsPerPage
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setNewPatient({ ...newPatient, [name]: value });
  };

  const handleAddPatient = () => {
    // In a real app, this would call an API to add the patient
    console.log('Adding new patient:', newPatient);
    setIsAddModalOpen(false);
    setNewPatient({
      name: '',
      email: '',
      phone: '',
      age: '',
      gender: '',
      bloodType: '',
    });
  };

  const handleViewPatient = (patient: PatientType) => {
    setSelectedPatient(patient);
    setIsViewModalOpen(true);
  };

  type PatientType = typeof mockPatients[0];

  const columns = [
    { header: 'Name', accessor: 'name' as keyof PatientType },
    { header: 'Email', accessor: 'email' as keyof PatientType },
    { header: 'Phone', accessor: 'phone' as keyof PatientType },
    { header: 'Age', accessor: 'age' as keyof PatientType },
    { header: 'Gender', accessor: 'gender' as keyof PatientType },
    {
      header: 'Status',
      accessor: 'status' as keyof PatientType,
      cell: (value: string) => (
        <Badge
          variant={value === 'Active' ? 'success' : 'danger'}
          size="sm"
        >
          {value}
        </Badge>
      ),
    },
    {
      header: 'Last Visit',
      accessor: 'lastVisit' as keyof PatientType,
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof PatientType,
      cell: (_: string, row: PatientType) => (
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleViewPatient(row)}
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
          <h1 className="text-2xl font-bold text-gray-900">Patients</h1>
          <p className="text-gray-600 mt-1">Manage patient records and information</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button
            variant="primary"
            icon={<PlusIcon className="h-5 w-5 mr-1" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Patient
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
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Table
          columns={columns}
          data={currentPatients}
          emptyMessage="No patients found"
        />

        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>

      {/* Add Patient Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Patient"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddPatient}>
              Add Patient
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            name="name"
            value={newPatient.name}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Email"
            name="email"
            type="email"
            value={newPatient.email}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Phone"
            name="phone"
            value={newPatient.phone}
            onChange={handleInputChange}
            required
          />
          <Input
            label="Age"
            name="age"
            type="number"
            value={newPatient.age}
            onChange={handleInputChange}
            required
          />
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Gender
            </label>
            <select
              name="gender"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newPatient.gender}
              onChange={handleInputChange}
              required
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Blood Type
            </label>
            <select
              name="bloodType"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newPatient.bloodType}
              onChange={handleInputChange}
            >
              <option value="">Select blood type</option>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>
      </Modal>

      {/* View Patient Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Patient Details"
        size="lg"
        footer={
          <div className="flex justify-end">
            <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
          </div>
        }
      >
        {selectedPatient && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center border-b border-gray-200 pb-4">
              <div className="flex-shrink-0 h-24 w-24 bg-gray-200 rounded-full flex items-center justify-center text-gray-500 text-2xl font-bold">
                {selectedPatient.name.charAt(0)}
              </div>
              <div className="mt-4 sm:mt-0 sm:ml-6">
                <h3 className="text-lg font-medium text-gray-900">{selectedPatient.name}</h3>
                <div className="mt-1 flex items-center">
                  <Badge
                    variant={selectedPatient.status === 'Active' ? 'success' : 'danger'}
                    size="sm"
                  >
                    {selectedPatient.status}
                  </Badge>
                  <span className="ml-2 text-sm text-gray-500">Patient ID: {selectedPatient.id}</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-sm font-medium text-gray-500">Contact Information</h4>
                <div className="mt-2 space-y-2">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Email:</span> {selectedPatient.email}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Phone:</span> {selectedPatient.phone}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500">Personal Information</h4>
                <div className="mt-2 space-y-2">
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Age:</span> {selectedPatient.age}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Gender:</span> {selectedPatient.gender}
                  </p>
                  <p className="text-sm text-gray-900">
                    <span className="font-medium">Blood Type:</span> {selectedPatient.bloodType}
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-sm font-medium text-gray-500">Medical History</h4>
              <div className="mt-2">
                <p className="text-sm text-gray-900">
                  <span className="font-medium">Last Visit:</span> {selectedPatient.lastVisit}
                </p>
                <p className="text-sm text-gray-500 mt-2">
                  No medical records available.
                </p>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Patients;