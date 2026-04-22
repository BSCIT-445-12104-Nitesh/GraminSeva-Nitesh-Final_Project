import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../lib/supabase';
import { Complaint } from '../services/complaintsService';
import { getAnnouncements, deleteAnnouncement, Announcement } from '../services/announcementsService';
import { AlertTriangle, Filter, LogOut, RefreshCcw, Search, Upload, Trash2, Calendar } from 'lucide-react';

export function AdminDashboard() {
  const navigate = useNavigate();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Complaint['status']>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImage, setNewsImage] = useState<File | null>(null);
  const [newsLoading, setNewsLoading] = useState(false);
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loadingAnnouncements, setLoadingAnnouncements] = useState(false);

  useEffect(() => {
    fetchAllComplaints();
    fetchAnnouncements();
  }, []);

  async function fetchAllComplaints() {
    try {
      setLoading(true);
      setError(null);

      // Check if supabase client is initialized
      if (!supabase) {
        throw new Error('Database connection not initialized');
      }

      // First check if the current user is an admin
      const { data: userData, error: userError } = await supabase.auth.getUser();
      if (userError) throw new Error('Authentication error');

      console.log('Current user:', userData.user);

      // Perform the query with proper error handling
      const { data, error } = await supabase
        .from('complaints')
        .select(`
          *,
          profiles:profile_id (full_name, village, state)
        `)
        .order('created_at', { ascending: false });

      if (error) {
        console.error('Database query error:', error);
        throw new Error(`Database query failed: ${error.message}`);
      }

      console.log('Fetched complaints data:', data);

      if (!data || data.length === 0) {
        console.log('No complaints found');
        setComplaints([]);
        return;
      }

      // Type check and transform the data
      const validComplaints = data.map(complaint => ({
        ...complaint,
        profiles: complaint.profiles || { full_name: 'Anonymous', village: '-', state: '-' }
      }));

      setComplaints(validComplaints);
    } catch (error: any) {
      console.error('Error fetching complaints:', error);
      setError(error.message || 'Failed to fetch complaints. Please try again later.');
    } finally {
      setLoading(false);
    }
  }

  async function updateStatus(id: string, newStatus: Complaint['status']) {
    try {
      const { error } = await supabase
        .from('complaints')
        .update({ status: newStatus })
        .eq('id', id);

      if (error) throw error;
      await fetchAllComplaints();
    } catch (error: any) {
      console.error('Error updating status:', error.message);
      setError('Failed to update complaint status. Please try again.');
    }
  }

  async function handleNewsUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!newsTitle || !newsContent) {
      setError('Please fill in all required fields');
      return;
    }

    setNewsLoading(true);
    setError(null);

    try {
      let fileUrl = null;
      let fileType = null;

      // Upload file if exists (image or PDF)
      if (newsImage) {
        // Validate file size (10MB max)
        const maxSize = 10 * 1024 * 1024; // 10MB in bytes
        if (newsImage.size > maxSize) {
          throw new Error('File size must be less than 10MB');
        }

        // Validate file type
        const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp', 'application/pdf'];
        if (!allowedTypes.includes(newsImage.type)) {
          throw new Error('Only images (JPEG, PNG, GIF, WebP) and PDF files are allowed');
        }

        const fileExt = newsImage.name.split('.').pop();
        const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

        // Upload to Supabase Storage
        const { error: uploadError, data } = await supabase.storage
          .from('announcements')
          .upload(fileName, newsImage, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error('Upload error:', uploadError);
          throw new Error(`File upload failed: ${uploadError.message}`);
        }

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('announcements')
          .getPublicUrl(fileName);

        fileUrl = publicUrl;
        fileType = newsImage.type;
      }

      // Create news entry
      const { error } = await supabase.from('announcements').insert([
        {
          title: newsTitle,
          content: newsContent,
          file_url: fileUrl,
          file_type: fileType,
          image_url: fileType?.startsWith('image/') ? fileUrl : null, // Backward compatibility
          created_at: new Date().toISOString(),
        },
      ]);

      if (error) {
        console.error('Database insert error:', error);
        throw new Error(`Failed to save announcement: ${error.message}`);
      }

      // Reset form
      setNewsTitle('');
      setNewsContent('');
      setNewsImage(null);

      // Reset file input
      const fileInput = document.getElementById('file-upload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';

      alert('News uploaded successfully!');

      // Refresh announcements list
      await fetchAnnouncements();
    } catch (error: any) {
      console.error('Error uploading news:', error);
      setError(error.message || 'Failed to upload news. Please try again.');
    } finally {
      setNewsLoading(false);
    }
  }

  async function fetchAnnouncements() {
    try {
      setLoadingAnnouncements(true);
      const data = await getAnnouncements(20);
      setAnnouncements(data);
    } catch (error: any) {
      console.error('Error fetching announcements:', error);
    } finally {
      setLoadingAnnouncements(false);
    }
  }

  async function handleDeleteAnnouncement(id: string, title: string) {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) {
      return;
    }

    try {
      await deleteAnnouncement(id);
      alert('Announcement deleted successfully!');
      await fetchAnnouncements();
    } catch (error: any) {
      console.error('Error deleting announcement:', error);
      setError('Failed to delete announcement. Please try again.');
    }
  }

  function formatDate(dateString: string) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }

  const filteredComplaints = complaints
    .filter(complaint =>
      filter === 'all' || complaint.status === filter
    )
    .filter(complaint =>
      searchQuery === '' ||
      complaint.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      complaint.description.toLowerCase().includes(searchQuery.toLowerCase())
    );

  const statusColors = {
    pending: 'bg-yellow-100 text-yellow-800',
    in_progress: 'bg-blue-100 text-blue-800',
    resolved: 'bg-green-100 text-green-800',
    rejected: 'bg-red-100 text-red-800'
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <RefreshCcw className="w-6 h-6 animate-spin text-green-600" />
        <span className="ml-2 text-gray-600">Loading complaints...</span>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="mt-1 text-gray-500">Manage complaints and announcements</p>
          </div>
          <button
            onClick={() => {
              supabase.auth.signOut();
              navigate('/login');
            }}
            className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </button>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg flex items-center text-red-700">
            <AlertTriangle className="w-5 h-5 mr-2" />
            {error}
          </div>
        )}

        {/* News Upload Section */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Upload News/Announcement</h2>
          <form onSubmit={handleNewsUpload} className="space-y-4">
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title</label>
              <input
                type="text"
                id="title"
                value={newsTitle}
                onChange={(e) => setNewsTitle(e.target.value)}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#f58634] focus:border-[#f58634] sm:text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
              <textarea
                id="content"
                value={newsContent}
                onChange={(e) => setNewsContent(e.target.value)}
                rows={4}
                className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-[#f58634] focus:border-[#f58634] sm:text-sm"
                required
              />
            </div>
            <div>
              <label htmlFor="file-upload" className="block text-sm font-medium text-gray-700">File (Image or PDF - Max 10MB)</label>
              <input
                type="file"
                id="file-upload"
                accept="image/*,application/pdf"
                onChange={(e) => setNewsImage(e.target.files?.[0] || null)}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-[#f58634] file:text-white hover:file:bg-[#f58634]/90"
              />
              <p className="mt-1 text-xs text-gray-500">Supported: JPEG, PNG, GIF, WebP, PDF (max 10MB)</p>
            </div>
            <button
              type="submit"
              disabled={newsLoading}
              className="inline-flex items-center px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-[#f58634] hover:bg-[#f58634]/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#f58634] disabled:opacity-50"
            >
              <Upload className="w-4 h-4 mr-2" />
              {newsLoading ? 'Uploading...' : 'Upload News'}
            </button>
          </form>
        </div>

        {/* Announcements Management Section */}
        <div className="mb-8 bg-white p-6 rounded-lg shadow">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">Manage Announcements</h2>
            <button
              onClick={fetchAnnouncements}
              className="inline-flex items-center px-3 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50"
            >
              <RefreshCcw className="w-4 h-4 mr-2" />
              Refresh
            </button>
          </div>

          {loadingAnnouncements ? (
            <div className="text-center py-8 text-gray-500">Loading announcements...</div>
          ) : announcements.length === 0 ? (
            <div className="text-center py-8 text-gray-500">No announcements yet. Upload one above!</div>
          ) : (
            <div className="space-y-3">
              {announcements.map((announcement) => (
                <div key={announcement.id} className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-semibold text-gray-900">{announcement.title}</h3>
                      <p className="mt-1 text-sm text-gray-600 line-clamp-2">{announcement.content}</p>
                      <div className="mt-2 flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        {formatDate(announcement.created_at)}
                      </div>
                    </div>
                    <button
                      onClick={() => handleDeleteAnnouncement(announcement.id, announcement.title)}
                      className="ml-4 inline-flex items-center px-3 py-2 border border-red-300 rounded-md text-sm font-medium text-red-700 bg-white hover:bg-red-50 transition-colors"
                    >
                      <Trash2 className="w-4 h-4 mr-1" />
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Complaints Section */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4 items-center justify-between bg-white p-4 rounded-lg shadow">
          <div className="flex items-center gap-4 w-full sm:w-auto">
            <Filter className="w-5 h-5 text-gray-400" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value as any)}
              className="border-gray-300 rounded-md focus:ring-[#f58634] focus:border-[#f58634]"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in_progress">In Progress</option>
              <option value="resolved">Resolved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search complaints..."
              className="pl-10 w-full border-gray-300 rounded-md focus:ring-[#f58634] focus:border-[#f58634]"
            />
          </div>
        </div>

        <div className="bg-white shadow-sm rounded-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Complaint</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Location</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredComplaints.map((complaint) => (
                <tr key={complaint.id}>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-gray-900">{complaint.title}</div>
                    <div className="text-sm text-gray-500">{complaint.description}</div>
                    <div className="text-xs text-gray-400 mt-1">
                      {new Date(complaint.created_at!).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">
                      {complaint.profiles?.full_name || 'Anonymous'}
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm text-gray-900">{complaint.profiles?.village || complaint.village || '-'}</div>
                    <div className="text-sm text-gray-500">{complaint.profiles?.state || complaint.state || '-'}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusColors[complaint.status]}`}>
                      {complaint.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <select
                      value={complaint.status}
                      onChange={(e) => updateStatus(complaint.id!, e.target.value as Complaint['status'])}
                      className="text-sm border-gray-300 rounded-md focus:ring-[#f58634] focus:border-[#f58634]"
                    >
                      <option value="pending">Pending</option>
                      <option value="in_progress">In Progress</option>
                      <option value="resolved">Resolved</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}