import React, { useEffect, useState } from 'react';
import { FileText, Brain, Sprout, Heart, Wallet, AlertTriangle, Megaphone, Calendar, Download, FileImage, File } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getLatestAnnouncements, Announcement } from '../services/announcementsService';

const stats = [
  { name: 'Active Complaints', value: '12', icon: FileText, color: 'text-orange-600', bg: 'bg-orange-100' },
  { name: 'AI Consultations', value: '48', icon: Brain, color: 'text-purple-600', bg: 'bg-purple-100' },
  { name: 'Krishi Queries', value: '24', icon: Sprout, color: 'text-green-600', bg: 'bg-green-100' },
  { name: 'Health Checkups', value: '8', icon: Heart, color: 'text-red-600', bg: 'bg-red-100' },
  { name: 'Banking Services', value: '16', icon: Wallet, color: 'text-blue-600', bg: 'bg-blue-100' },
  { name: 'Emergency Alerts', value: '3', icon: AlertTriangle, color: 'text-yellow-600', bg: 'bg-yellow-100' },
];

const recentActivities = [
  { id: 1, type: 'Complaint', title: 'Road maintenance request submitted', time: '2 hours ago' },
  { id: 2, type: 'Healthcare', title: 'Telemedicine appointment scheduled', time: '4 hours ago' },
  { id: 3, type: 'Agriculture', title: 'Crop disease consultation completed', time: '1 day ago' },
  { id: 4, type: 'Banking', title: 'Aadhaar linking request processed', time: '2 days ago' },
];

export function Dashboard() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  async function fetchAnnouncements() {
    try {
      setLoadingAnnouncements(true);
      const data = await getLatestAnnouncements(5);
      setAnnouncements(data);
    } catch (error) {
      console.error('Error loading announcements:', error);
    } finally {
      setLoadingAnnouncements(false);
    }
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMs = now.getTime() - date.getTime();
    const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
    const diffInDays = Math.floor(diffInHours / 24);

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    if (diffInDays < 7) return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;

    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    });
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome to GraminSeva</h1>
        <p className="mt-1 text-gray-500">Here's an overview of your activities and services</p>
      </div>

      {/* Latest Announcements */}
      {announcements.length > 0 && (
        <div className="bg-gradient-to-r from-[#f58634] to-[#a1cd47] rounded-lg shadow-lg p-6 text-white">
          <div className="flex items-center mb-4">
            <Megaphone className="w-6 h-6 mr-2" />
            <h2 className="text-xl font-bold">Latest Announcements</h2>
          </div>
          <div className="space-y-3">
            {loadingAnnouncements ? (
              <div className="text-white/80">Loading announcements...</div>
            ) : (
              announcements.slice(0, 3).map((announcement) => (
                <Link
                  key={announcement.id}
                  to="/announcements"
                  className="block bg-white/10 backdrop-blur-sm rounded-lg p-4 hover:bg-white/25 transition-colors cursor-pointer"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-lg">{announcement.title}</h3>
                      <p className="mt-1 text-white/90 text-sm line-clamp-2">{announcement.content}</p>

                      {/* File Attachment */}
                      {announcement.file_url && (
                        <div className="mt-3 flex items-center gap-2">
                          {announcement.file_type?.startsWith('image/') ? (
                            <FileImage className="w-4 h-4 text-white/80" />
                          ) : (
                            <File className="w-4 h-4 text-white/80" />
                          )}
                          <span className="text-xs text-white/90">
                            {announcement.file_type?.startsWith('image/') ? '📷 Image attached' : '📄 PDF attached'}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex items-center text-xs text-white/80 ml-4">
                      <Calendar className="w-3 h-3 mr-1" />
                      {formatDate(announcement.created_at)}
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
          {announcements.length > 3 && (
            <div className="mt-4 text-center">
              <a href="/announcements" className="text-sm text-white/90 hover:text-white underline">
                View all announcements →
              </a>
            </div>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center">
              <div className={`w-12 h-12 ${stat.bg} rounded-lg flex items-center justify-center`}>
                <stat.icon className={`w-6 h-6 ${stat.color === 'text-orange-600' ? 'text-[#a1cd47]' : stat.color === 'text-green-600' ? 'text-[#f58634]' : stat.color}`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-500">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activities */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="text-lg font-medium text-gray-900">Recent Activities</h2>
        </div>
        <div className="divide-y divide-gray-200">
          {recentActivities.map((activity) => (
            <div key={activity.id} className="px-6 py-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                  <p className="text-sm text-[#f58634]">{activity.type}</p>
                </div>
                <p className="text-sm text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}