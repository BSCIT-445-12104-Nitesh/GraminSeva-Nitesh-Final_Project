import React, { useState } from 'react';
import { Phone, AlertTriangle, Ambulance, Slice as Police, Siren as Fire, MapPin } from 'lucide-react';

const emergencyContacts = [
  { name: 'Police', number: '100', icon: Police },
  { name: 'Ambulance', number: '108', icon: Ambulance },
  { name: 'Fire', number: '101', icon: Fire },
  { name: 'Women Helpline', number: '1091', icon: Phone },
  { name: 'Child Helpline', number: '1098', icon: Phone },
  { name: 'Disaster Management', number: '1070', icon: AlertTriangle },
];

const alerts = [
  {
    id: 1,
    type: 'Weather',
    message: 'Heavy rainfall expected in the next 24 hours',
    severity: 'medium',
    timestamp: new Date('2025-03-15T10:00:00')
  },
  {
    id: 2,
    type: 'Health',
    message: 'COVID-19 vaccination camp in your area tomorrow',
    severity: 'low',
    timestamp: new Date('2025-03-15T09:30:00')
  }
];

export function Emergency() {
  const [location, setLocation] = useState('');

  const handleEmergencyCall = (number: string) => {
    // In a real application, this would integrate with the device's phone system
    console.log(`Calling emergency number: ${number}`);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Emergency Services</h1>
        <p className="mt-1 text-gray-500">Quick access to emergency services and alerts</p>
      </div>

      {/* Location Input */}
      <div className="bg-white p-6 rounded-lg shadow">
        <div className="flex items-center gap-4">
          <MapPin className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Enter your current location"
            className="flex-1 border-gray-300 rounded-md focus:ring-red-500 focus:border-red-500"
          />
          <button className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700">
            Update Location
          </button>
        </div>
      </div>

      {/* Emergency Contacts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {emergencyContacts.map((contact, index) => (
          <button
            key={index}
            onClick={() => handleEmergencyCall(contact.number)}
            className="bg-white p-6 rounded-lg shadow hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <contact.icon className="w-6 h-6 text-red-600" />
              </div>
              <div className="text-left">
                <h3 className="font-medium text-gray-900">{contact.name}</h3>
                <p className="text-lg font-bold text-red-600">{contact.number}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Active Alerts */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Active Alerts</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {alerts.map((alert) => (
            <div key={alert.id} className="p-6">
              <div className="flex items-start gap-4">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  alert.severity === 'high' ? 'bg-red-100' :
                  alert.severity === 'medium' ? 'bg-yellow-100' :
                  'bg-blue-100'
                }`}>
                  <AlertTriangle className={`w-5 h-5 ${
                    alert.severity === 'high' ? 'text-red-600' :
                    alert.severity === 'medium' ? 'text-yellow-600' :
                    'text-blue-600'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-gray-900">{alert.type} Alert</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      alert.severity === 'high' ? 'bg-red-100 text-red-800' :
                      alert.severity === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-blue-100 text-blue-800'
                    }`}>
                      {alert.severity.charAt(0).toUpperCase() + alert.severity.slice(1)}
                    </span>
                  </div>
                  <p className="mt-1 text-gray-600">{alert.message}</p>
                  <p className="mt-2 text-sm text-gray-500">
                    {alert.timestamp.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Emergency Guidelines */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Emergency Guidelines</h2>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <h3 className="font-medium text-red-800">In Case of Emergency</h3>
              <ul className="mt-2 space-y-2 text-red-700">
                <li>Stay calm and assess the situation</li>
                <li>Call the appropriate emergency number</li>
                <li>Share your exact location</li>
                <li>Follow instructions from emergency personnel</li>
              </ul>
            </div>
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-medium text-yellow-800">Natural Disaster</h3>
              <ul className="mt-2 space-y-2 text-yellow-700">
                <li>Move to higher ground during floods</li>
                <li>Stay away from windows during storms</li>
                <li>Keep emergency supplies ready</li>
                <li>Follow evacuation orders promptly</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}