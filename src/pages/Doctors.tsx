import React, { useState } from 'react';
import { PlusIcon, MagnifyingGlassIcon, AcademicCapIcon, BriefcaseIcon, PhoneIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import Card from '../components/common/Card';
import Table from '../components/common/Table';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Badge from '../components/common/Badge';
import Modal from '../components/common/Modal';
import Pagination from '../components/common/Pagination';

// Mock doctors data
const mockDoctors = [
  {
    id: 'D-101',
    name: 'Dr. John Smith',
    specialty: 'Cardiology',
    qualification: 'MD, FACC',
    experience: '15 years',
    email: 'john.smith@hospital.com',
    phone: '(555) 123-4567',
    status: 'Active',
    patients: 42,
    appointments: 8,
    imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
  },
  {
    id: 'D-102',
    name: 'Dr. Emily Johnson',
    specialty: 'Neurology',
    qualification: 'MD, PhD',
    experience: '12 years',
    email: 'emily.johnson@hospital.com',
    phone: '(555) 234-5678',
    status: 'Active',
    patients: 38,
    appointments: 5,
    imageUrl: 'https://randomuser.me/api/portraits/women/2.jpg',
  },
  {
    id: 'D-103',
    name: 'Dr. Michael Williams',
    specialty: 'Dermatology',
    qualification: 'MD, FAAD',
    experience: '10 years',
    email: 'michael.williams@hospital.com',
    phone: '(555) 345-6789',
    status: 'On Leave',
    patients: 45,
    appointments: 0,
    imageUrl: 'https://randomuser.me/api/portraits/men/3.jpg',
  },
  {
    id: 'D-104',
    name: 'Dr. Sarah Davis',
    specialty: 'Orthopedics',
    qualification: 'MD, FAAOS',
    experience: '8 years',
    email: 'sarah.davis@hospital.com',
    phone: '(555) 456-7890',
    status: 'Active',
    patients: 36,
    appointments: 6,
    imageUrl: 'https://randomuser.me/api/portraits/women/4.jpg',
  },
  {
    id: 'D-105',
    name: 'Dr. Robert Miller',
    specialty: 'Ophthalmology',
    qualification: 'MD, FAAO',
    experience: '20 years',
    email: 'robert.miller@hospital.com',
    phone: '(555) 567-8901',
    status: 'Active',
    patients: 50,
    appointments: 7,
    imageUrl: 'https://randomuser.me/api/portraits/men/5.jpg',
  },
];

// Mock departments for dropdown
const mockDepartments = [
  { id: 1, name: 'Cardiology' },
  { id: 2, name: 'Neurology' },
  { id: 3, name: 'Dermatology' },
  { id: 4, name: 'Orthopedics' },
  { id: 5, name: 'Ophthalmology' },
  { id: 6, name: 'Pediatrics' },
  { id: 7, name: 'Psychiatry' },
  { id: 8, name: 'Oncology' },
  { id: 9, name: 'Gynecology' },
  { id: 10, name: 'Urology' },
];

const Doctors: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isViewModalOpen, setIsViewModalOpen] = useState(false);
  const [selectedDoctor, setSelectedDoctor] = useState<any>(null);
  const [newDoctor, setNewDoctor] = useState({
    name: '',
    specialty: '',
    qualification: '',
    experience: '',
    email: '',
    phone: '',
    bio: '',
  });

  // Filter doctors based on search term
  const filteredDoctors = mockDoctors.filter(
    (doctor) =>
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialty.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.qualification.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const doctorsPerPage = 5;
  const totalPages = Math.ceil(filteredDoctors.length / doctorsPerPage);
  const currentDoctors = filteredDoctors.slice(
    (currentPage - 1) * doctorsPerPage,
    currentPage * doctorsPerPage
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setNewDoctor({ ...newDoctor, [name]: value });
  };

  const handleAddDoctor = () => {
    // In a real app, this would call an API to add the doctor
    console.log('Adding new doctor:', newDoctor);
    setIsAddModalOpen(false);
    setNewDoctor({
      name: '',
      specialty: '',
      qualification: '',
      experience: '',
      email: '',
      phone: '',
      bio: '',
    });
  };

  const handleViewDoctor = (doctor: any) => {
    setSelectedDoctor(doctor);
    setIsViewModalOpen(true);
  };

  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'On Leave':
        return 'warning';
      case 'Inactive':
        return 'danger';
      default:
        return 'secondary';
    }
  };

  type DoctorType = typeof mockDoctors[0];

  const columns = [
    {
      header: 'Doctor',
      accessor: 'name' as keyof DoctorType,
      cell: (value: string, row: DoctorType) => (
        <div className="flex items-center">
          <img
            src={row.imageUrl}
            alt={value}
            className="h-10 w-10 rounded-full mr-3"
          />
          <div>
            <div className="font-medium text-gray-900">{value}</div>
            <div className="text-sm text-gray-500">{row.id}</div>
          </div>
        </div>
      ),
    },
    { header: 'Specialty', accessor: 'specialty' as keyof DoctorType },
    { header: 'Qualification', accessor: 'qualification' as keyof DoctorType },
    { header: 'Experience', accessor: 'experience' as keyof DoctorType },
    {
      header: 'Status',
      accessor: 'status' as keyof DoctorType,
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
      header: 'Patients',
      accessor: 'patients' as keyof DoctorType,
      cell: (value: number) => (
        <span className="font-medium">{value}</span>
      ),
    },
    {
      header: 'Actions',
      accessor: 'id' as keyof DoctorType,
      cell: (_: string, row: DoctorType) => (
        <div className="flex space-x-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={() => handleViewDoctor(row)}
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
          <h1 className="text-2xl font-bold text-gray-900">Doctors</h1>
          <p className="text-gray-600 mt-1">Manage doctor profiles and specialties</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Button
            variant="primary"
            icon={<PlusIcon className="h-5 w-5 mr-1" />}
            onClick={() => setIsAddModalOpen(true)}
          >
            Add Doctor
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
              placeholder="Search doctors..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <Table
          columns={columns}
          data={currentDoctors}
          emptyMessage="No doctors found"
        />

        <div className="mt-4">
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </div>
      </Card>

      {/* Add Doctor Modal */}
      <Modal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        title="Add New Doctor"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button variant="primary" onClick={handleAddDoctor}>
              Add Doctor
            </Button>
          </div>
        }
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            label="Full Name"
            name="name"
            value={newDoctor.name}
            onChange={handleInputChange}
            placeholder="Dr. John Smith"
            required
          />

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Specialty
            </label>
            <select
              name="specialty"
              className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm rounded-md"
              value={newDoctor.specialty}
              onChange={handleInputChange}
              required
            >
              <option value="">Select specialty</option>
              {mockDepartments.map((department) => (
                <option key={department.id} value={department.name}>
                  {department.name}
                </option>
              ))}
            </select>
          </div>

          <Input
            label="Qualification"
            name="qualification"
            value={newDoctor.qualification}
            onChange={handleInputChange}
            placeholder="MD, FACC"
            required
          />

          <Input
            label="Experience"
            name="experience"
            value={newDoctor.experience}
            onChange={handleInputChange}
            placeholder="10 years"
            required
          />

          <Input
            label="Email"
            name="email"
            type="email"
            value={newDoctor.email}
            onChange={handleInputChange}
            placeholder="doctor@hospital.com"
            required
          />

          <Input
            label="Phone"
            name="phone"
            value={newDoctor.phone}
            onChange={handleInputChange}
            placeholder="(555) 123-4567"
            required
          />

          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Professional Bio
            </label>
            <textarea
              name="bio"
              rows={4}
              className="shadow-sm focus:ring-primary-500 focus:border-primary-500 block w-full sm:text-sm border-gray-300 rounded-md"
              placeholder="Brief professional background and specializations"
              value={newDoctor.bio}
              onChange={handleInputChange}
            />
          </div>
        </div>
      </Modal>

      {/* View Doctor Modal */}
      <Modal
        isOpen={isViewModalOpen}
        onClose={() => setIsViewModalOpen(false)}
        title="Doctor Profile"
        size="lg"
        footer={
          <div className="flex justify-end space-x-3">
            <Button variant="outline" onClick={() => setIsViewModalOpen(false)}>
              Close
            </Button>
            <Button variant="primary">
              Edit Profile
            </Button>
          </div>
        }
      >
        {selectedDoctor && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center sm:items-start">
              <img
                src={selectedDoctor.imageUrl}
                alt={selectedDoctor.name}
                className="h-24 w-24 rounded-full mb-4 sm:mb-0 sm:mr-6"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-900">{selectedDoctor.name}</h3>
                <div className="mt-1 flex items-center">
                  <Badge
                    variant={getStatusBadgeVariant(selectedDoctor.status)}
                    size="sm"
                  >
                    {selectedDoctor.status}
                  </Badge>
                  <span className="ml-2 text-sm text-gray-500">{selectedDoctor.specialty}</span>
                </div>
                <p className="mt-2 text-sm text-gray-600">{selectedDoctor.id}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border-t border-gray-200 pt-6">
              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Professional Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <AcademicCapIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">
                      <span className="font-medium">Qualification:</span> {selectedDoctor.qualification}
                    </span>
                  </div>
                  <div className="flex items-center">
                    <BriefcaseIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">
                      <span className="font-medium">Experience:</span> {selectedDoctor.experience}
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-sm font-medium text-gray-500 mb-3">Contact Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center">
                    <EnvelopeIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">{selectedDoctor.email}</span>
                  </div>
                  <div className="flex items-center">
                    <PhoneIcon className="h-5 w-5 text-gray-400 mr-2" />
                    <span className="text-sm text-gray-900">{selectedDoctor.phone}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Statistics</h4>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm font-medium text-gray-500">Total Patients</div>
                  <div className="mt-1 text-2xl font-semibold text-primary-600">{selectedDoctor.patients}</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm font-medium text-gray-500">Appointments Today</div>
                  <div className="mt-1 text-2xl font-semibold text-primary-600">{selectedDoctor.appointments}</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm font-medium text-gray-500">Success Rate</div>
                  <div className="mt-1 text-2xl font-semibold text-primary-600">98%</div>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="text-sm font-medium text-gray-500">Years of Service</div>
                  <div className="mt-1 text-2xl font-semibold text-primary-600">
                    {parseInt(selectedDoctor.experience)}
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-200 pt-6">
              <h4 className="text-sm font-medium text-gray-500 mb-3">Professional Bio</h4>
              <p className="text-sm text-gray-700">
                {selectedDoctor.bio || 
                  `Dr. ${selectedDoctor.name.split(' ')[1]} is a highly skilled ${selectedDoctor.specialty} specialist with ${selectedDoctor.experience} of experience. They have completed their ${selectedDoctor.qualification} and have been providing exceptional care to patients at our hospital.`}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Doctors;