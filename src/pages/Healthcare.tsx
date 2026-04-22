import React from 'react';
import { Calendar, Phone, Video, Stethoscope, Pill as Pills, FileText } from 'lucide-react';

const upcomingAppointments = [
  {
    id: 1,
    doctor: 'Dr. Sharma',
    specialty: 'General Physician',
    date: '2025-03-20',
    time: '10:00 AM',
    type: 'video'
  },
  {
    id: 2,
    doctor: 'Dr. Patel',
    specialty: 'Pediatrician',
    date: '2025-03-22',
    time: '2:30 PM',
    type: 'in-person'
  }
];

const healthRecords = [
  {
    id: 1,
    type: 'Vaccination',
    date: '2025-02-15',
    details: 'COVID-19 Booster Shot'
  },
  {
    id: 2,
    type: 'Blood Test',
    date: '2025-02-01',
    details: 'Regular health checkup'
  },
  {
    id: 3,
    type: 'Prescription',
    date: '2025-01-25',
    details: 'Fever medication'
  }
];

export function Healthcare() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Healthcare Services</h1>
        <p className="mt-1 text-gray-500">Manage your health appointments and records</p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <button className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Video className="w-6 h-6 text-blue-600" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-gray-900">Telemedicine</h3>
              <p className="text-sm text-gray-500">Consult doctors online</p>
            </div>
          </div>
        </button>

        <button className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-gray-900">Book Appointment</h3>
              <p className="text-sm text-gray-500">Schedule a visit</p>
            </div>
          </div>
        </button>

        <button className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
              <Phone className="w-6 h-6 text-red-600" />
            </div>
            <div className="text-left">
              <h3 className="font-medium text-gray-900">Emergency</h3>
              <p className="text-sm text-gray-500">Call for ambulance</p>
            </div>
          </div>
        </button>
      </div>

      {/* Upcoming Appointments */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Upcoming Appointments</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {upcomingAppointments.map((appointment) => (
            <div key={appointment.id} className="p-6">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  {appointment.type === 'video' ? (
                    <Video className="w-8 h-8 text-blue-500" />
                  ) : (
                    <Stethoscope className="w-8 h-8 text-green-500" />
                  )}
                  <div>
                    <h3 className="font-medium text-gray-900">{appointment.doctor}</h3>
                    <p className="text-sm text-gray-500">{appointment.specialty}</p>
                    <p className="text-sm text-gray-500">
                      {new Date(appointment.date).toLocaleDateString()} at {appointment.time}
                    </p>
                  </div>
                </div>
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
                  Join Call
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Health Records */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Health Records</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {healthRecords.map((record) => (
            <div key={record.id} className="p-6">
              <div className="flex items-center gap-4">
                {record.type === 'Vaccination' ? (
                  <Pills className="w-6 h-6 text-purple-500" />
                ) : record.type === 'Blood Test' ? (
                  <FileText className="w-6 h-6 text-red-500" />
                ) : (
                  <FileText className="w-6 h-6 text-blue-500" />
                )}
                <div>
                  <h3 className="font-medium text-gray-900">{record.type}</h3>
                  <p className="text-sm text-gray-500">{record.details}</p>
                  <p className="text-sm text-gray-500">
                    {new Date(record.date).toLocaleDateString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}