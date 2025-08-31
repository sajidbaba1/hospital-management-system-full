import React, { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon, UserGroupIcon, UserIcon } from '@heroicons/react/24/outline';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';
import Pagination from '../components/common/Pagination';

// Mock departments data
const mockDepartments = [
  {
    id: 1,
    name: 'Cardiology',
    description: 'Diagnosis and treatment of heart disorders',
    head: 'Dr. John Smith',
    staff: 15,
    patients: 42,
    location: 'Building A, Floor 3',
    status: 'Active',
  },
  {
    id: 2,
    name: 'Neurology',
    description: 'Diagnosis and treatment of nervous system disorders',
    head: 'Dr. Emily Johnson',
    staff: 12,
    patients: 38,
    location: 'Building B, Floor 2',
    status: 'Active',
  },
  {
    id: 3,
    name: 'Dermatology',
    description: 'Diagnosis and treatment of skin disorders',
    head: 'Dr. Michael Williams',
    staff: 8,
    patients: 45,
    location: 'Building A, Floor 1',
    status: 'Active',
  },
  {
    id: 4,
    name: 'Orthopedics',
    description: 'Diagnosis and treatment of musculoskeletal disorders',
    head: 'Dr. Sarah Davis',
    staff: 14,
    patients: 36,
    location: 'Building C, Floor 2',
    status: 'Active',
  },
  {
    id: 5,
    name: 'Ophthalmology',
    description: 'Diagnosis and treatment of eye disorders',
    head: 'Dr. Robert Miller',
    staff: 10,
    patients: 50,
    location: 'Building B, Floor 1',
    status: 'Active',
  },
  {
    id: 6,
    name: 'Pediatrics',
    description: 'Medical care of infants, children, and adolescents',
    head: 'Dr. Jennifer Wilson',
    staff: 18,
    patients: 65,
    location: 'Building A, Floor 2',
    status: 'Active',
  },
  {
    id: 7,
    name: 'Psychiatry',
    description: 'Diagnosis and treatment of mental disorders',
    head: 'Dr. David Brown',
    staff: 9,
    patients: 30,
    location: 'Building D, Floor 1',
    status: 'Active',
  },
];

// Mock doctors for department head dropdown
const mockDoctors = [
  { id: 'D-101', name: 'Dr. John Smith' },
  { id: 'D-102', name: 'Dr. Emily Johnson' },
  { id: 'D-103', name: 'Dr. Michael Williams' },
  { id: 'D-104', name: 'Dr. Sarah Davis' },
  { id: 'D-105', name: 'Dr. Robert Miller' },
  { id: 'D-106', name: 'Dr. Jennifer Wilson' },
  { id: 'D-107', name: 'Dr. David Brown' },
  { id: 'D-108', name: 'Dr. Lisa Taylor' },
  { id: 'D-109', name: 'Dr. James Anderson' },
  { id: 'D-110', name: 'Dr. Patricia Martinez' },
];

const Departments: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedDepartment, setSelectedDepartment] = useState<any>(null);
  const [newDepartment, setNewDepartment] = useState({
    name: '',
    description: '',
    head: '',
    location: '',
  });

  // Filter departments based on search term
  const filteredDepartments = mockDepartments.filter(
    (department) =>
      department.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      department.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      department.head.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const departmentsPerPage = 5;
  const totalPages = Math.ceil(filteredDepartments.length / departmentsPerPage);
  const currentDepartments = filteredDepartments.slice(
    (currentPage - 1) * departmentsPerPage,
    currentPage * departmentsPerPage
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewDepartment({ ...newDepartment, [name]: value });
  };

  const handleAddDepartment = () => {
    // In a real app, this would call an API to add the department
    console.log('Adding new department:', newDepartment);
    setIsAddModalOpen(false);
    setNewDepartment({
      name: '',
      description: '',
      head: '',
      location: '',
    });
  };

  const handleViewDepartment = (department: any) => {
    setSelectedDepartment(department);
    setIsViewModalOpen(true);
  };

  type DepartmentType = typeof mockDepartments[0];

  const columns = [
    { header: 'Name', accessor: 'name' as keyof DepartmentType },
    { header: 'Description', accessor: 'description' as keyof DepartmentType },
    { header: 'Head', accessor: 'head' as keyof DepartmentType },
    {
      header: 'Staff',
      accessor: 'staff' as keyof DepartmentType,
      cell: (value: number) => (
        <div className="flex items-center">
          <UserGroupIcon className="h-5 w-5 text-gray-400 mr-1" />
          <span>{value}</span>
        </div>
      ),
    },
    {
      header: 'Patients',
      accessor: 'patients' as keyof DepartmentType,
      cell: (value: number) => (
        <div className="flex items-center">
          <UserIcon className="h-5 w-5 text-gray-400 mr-1" />
          <span>{value}</span>
        </div>
      ),
    },
    { header: 'Location', accessor: 'location' as keyof DepartmentType },
    {
      header: 'Actions',
      accessor: 'id' as keyof DepartmentType,
      cell: (_: number, row: DepartmentType) => (
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleViewDepartment(row)}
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
          <h1 className="text-2xl font-bold text-gray-900">Departments</h1>
          <p className="text-gray-600 mt-1">Manage hospital departments and specialties</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button
            variant="primary"
            icon={<PlusIcon className="h-5 w-5 mr-1" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Department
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
              placeholder="Search departments..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Table
          columns={columns}
          data={currentDepartments}
          emptyMessage="No departments found"
        />

        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>

      {/* Add Department Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Department"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddDepartment}>
              Add Department
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Department Name"
            name="name"
            value={newDepartment.name}
            onChange={handleInputChange}
            placeholder="e.g., Cardiology"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Department Head
            </label>
            <select
              name="head"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newDepartment.head}
              onChange={handleInputChange}
              required
            >
              <option value="">Select department head</option>
              {mockDoctors.map((doctor) => (
                <option key={doctor.id} value={doctor.name}>
                  {doctor.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Location"
            name="location"
            value={newDepartment.location}
            onChange={handleInputChange}
            placeholder="e.g., Building A, Floor 3"
            required
          />

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              rows={3}
              className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder="Brief description of the department's specialization and services"
              value={newDepartment.description}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
      </Modal>

      {/* View Department Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Department Details"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary">
              Edit Department
            </Button>
          </div>
        }
      >
        {selectedDepartment && (
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">{selectedDepartment.name}</h3>
              <p className="mt-1 text-sm text-gray-600">{selectedDepartment.description}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-6">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Department Information</h4>
                <div className="space-y-3">
                  <div>
                    <span className="text-sm font-medium text-gray-500">Department Head:</span>
                    <p className="mt-1 text-sm text-gray-900">{selectedDepartment.head}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Location:</span>
                    <p className="mt-1 text-sm text-gray-900">{selectedDepartment.location}</p>
                  </div>
                  <div>
                    <span className="text-sm font-medium text-gray-500">Status:</span>
                    <p className="mt-1 text-sm text-gray-900">{selectedDepartment.status}</p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Statistics</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                      <UserGroupIcon className="h-5 w-5 text-primary-500 mr-2" />
                      <span className="text-sm font-medium text-gray-500">Staff Members</span>
                    </div>
                    <div className="mt-1 text-2xl font-semibold text-primary-600">{selectedDepartment.staff}</div>
                  </div>
                  <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                    <div className="flex items-center">
                      <UserIcon className="h-5 w-5 text-primary-500 mr-2" />
                      <span className="text-sm font-medium text-gray-500">Active Patients</span>
                    </div>
                    <div className="mt-1 text-2xl font-semibold text-primary-600">{selectedDepartment.patients}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Staff Members</h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* This would be populated with actual staff data in a real application */}
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                    <UserIcon className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">{selectedDepartment.head}</div>
                    <div className="text-xs text-gray-500">Department Head</div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                    <UserIcon className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Dr. Jane Wilson</div>
                    <div className="text-xs text-gray-500">Senior Specialist</div>
                  </div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200 flex items-center">
                  <div className="h-8 w-8 rounded-full bg-primary-100 flex items-center justify-center mr-3">
                    <UserIcon className="h-4 w-4 text-primary-600" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-gray-900">Dr. Mark Thompson</div>
                    <div className="text-xs text-gray-500">Specialist</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <Button variant="outline" size="sm">
                  View All Staff Members
                </Button>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Equipment and Facilities</h4>
              <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
                <li>Advanced diagnostic equipment</li>
                <li>Specialized treatment rooms</li>
                <li>Patient monitoring systems</li>
                <li>Research laboratory</li>
                <li>Teaching facilities</li>
              </ul>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Departments;