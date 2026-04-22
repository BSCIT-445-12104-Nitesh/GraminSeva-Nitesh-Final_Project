import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Calendar, Download, FileImage, File } from 'lucide-react';
import { getAnnouncements, Announcement } from '../services/announcementsService';

export function Announcements() {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  async function fetchAnnouncements() {
    try {
      setLoading(true);
      const data = await getAnnouncements(50);
      setAnnouncements(data);
    } catch (error) {
      console.error('Error loading announcements:', error);
    } finally {
      setLoading(false);
    }
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f58634]/10 via-white to-[#a1cd47]/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link
            to="/dashboard"
            className="inline-flex items-center text-[#f58634] hover:text-[#a1cd47] transition-colors mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">📢 Announcements</h1>
          <p className="text-gray-600">Stay updated with the latest news and government schemes</p>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#f58634] mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading announcements...</p>
          </div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow">
            <p className="text-gray-600">No announcements available at the moment.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {announcements.map((announcement) => (
              <div
                key={announcement.id}
                className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow p-6 border-l-4 border-[#f58634]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h2 className="text-xl font-semibold text-gray-900 mb-2">
                      {announcement.title}
                    </h2>
                    <p className="text-gray-700 mb-3">{announcement.content}</p>

                    {/* File Attachment */}
                    {announcement.file_url && (
                      <div className="mt-3 inline-flex items-center gap-2 bg-gradient-to-r from-[#f58634]/10 to-[#a1cd47]/10 px-4 py-2 rounded-lg">
                        {announcement.file_type?.startsWith('image/') ? (
                          <FileImage className="w-5 h-5 text-[#f58634]" />
                        ) : (
                          <File className="w-5 h-5 text-[#f58634]" />
                        )}
                        <a
                          href={announcement.file_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center text-sm font-medium text-[#f58634] hover:text-[#a1cd47] transition-colors"
                        >
                          {announcement.file_type?.startsWith('image/') ? 'View Image' : 'Download PDF'}
                          <Download className="w-4 h-4 ml-1" />
                        </a>
                      </div>
                    )}
                  </div>

                  <div className="ml-4 flex items-center text-sm text-gray-500">
                    <Calendar className="w-4 h-4 mr-1" />
                    {formatDate(announcement.created_at)}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}