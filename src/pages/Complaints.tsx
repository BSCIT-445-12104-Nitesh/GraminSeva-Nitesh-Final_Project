import React, { useState, useEffect } from 'react';
import { AlertCircle, CheckCircle, Clock, Loader2, Filter } from 'lucide-react';
import { createComplaint, getUserComplaints, Complaint } from '../services/complaintsService';

const CATEGORIES = [
  { value: 'infrastructure', label: 'Infrastructure' },
  { value: 'sanitation', label: 'Sanitation' },
  { value: 'education', label: 'Education' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'water', label: 'Water Supply' },
  { value: 'electricity', label: 'Electricity' },
  { value: 'agriculture', label: 'Agriculture' },
  { value: 'other', label: 'Other' }
];

const STATUS_COLORS = {
  pending: 'text-yellow-600 bg-yellow-50',
  in_progress: 'text-blue-600 bg-blue-50',
  resolved: 'text-green-600 bg-green-50',
  rejected: 'text-red-600 bg-red-50'
};

const STATUS_ICONS = {
  pending: Clock,
  in_progress: AlertCircle,
  resolved: CheckCircle,
  rejected: AlertCircle
};

export function Complaints() {
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [newComplaint, setNewComplaint] = useState({
    title: '',
    description: '',
    category: 'infrastructure'
  });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | Complaint['status']>('all');

  useEffect(() => {
    fetchComplaints();
  }, []);

  async function fetchComplaints() {
    try {
      setLoading(true);
      const data = await getUserComplaints();
      setComplaints(data);
    } catch (error: any) {
      console.error('Error fetching complaints:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      setSubmitting(true);
      setError(null);
      
      if (!newComplaint.title.trim()) {
        throw new Error('Title is required');
      }
      if (!newComplaint.description.trim()) {
        throw new Error('Description is required');
      }

      const complaint = await createComplaint(newComplaint);
      setComplaints(prev => [complaint, ...prev]);
      setNewComplaint({
        title: '',
        description: '',
        category: 'infrastructure'
      });
    } catch (error: any) {
      console.error('Error submitting complaint:', error);
      setError(error.message);
    } finally {
      setSubmitting(false);
    }
  }

  const filteredComplaints = complaints.filter(complaint => 
    filter === 'all' || complaint.status === filter
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-2 text-gray-600">Loading complaints...</span>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Complaints Box</h1>
        <p className="mt-1 text-gray-500">Submit and track your grievances</p>
      </div>

      {/* Submit Complaint Form */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-medium text-gray-900 mb-4">Submit New Complaint</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Title</label>
            <input
              type="text"
              value={newComplaint.title}
              onChange={(e) => setNewComplaint({ ...newComplaint, title: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              placeholder="Brief title of your complaint"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Category</label>
            <select
              value={newComplaint.category}
              onChange={(e) => setNewComplaint({ ...newComplaint, category: e.target.value })}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
            >
              {CATEGORIES.map(category => (
                <option key={category.value} value={category.value}>
                  {category.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              value={newComplaint.description}
              onChange={(e) => setNewComplaint({ ...newComplaint, description: e.target.value })}
              rows={4}
              className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
              placeholder="Detailed description of your complaint"
              required
            />
          </div>

          {error && (
            <div className="p-3 rounded-md bg-red-50 text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Submitting...
              </>
            ) : (
              'Submit Complaint'
            )}
          </button>
        </form>
      </div>

      {/* Complaints List */}
      <div className="bg-white rounded-lg shadow">
        <div className="px-6 py-4 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-medium text-gray-900">Your Complaints</h2>
            <div className="flex items-center space-x-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={filter}
                onChange={(e) => setFilter(e.target.value as any)}
                className="text-sm border-0 focus:ring-0"
              >
                <option value="all">All Status</option>
                <option value="pending">Pending</option>
                <option value="in_progress">In Progress</option>
                <option value="resolved">Resolved</option>
                <option value="rejected">Rejected</option>
              </select>
            </div>
          </div>
        </div>

        <div className="divide-y divide-gray-200">
          {filteredComplaints.length === 0 ? (
            <div className="p-6 text-center text-gray-500">
              No complaints found
            </div>
          ) : (
            filteredComplaints.map(complaint => {
              const StatusIcon = STATUS_ICONS[complaint.status];
              return (
                <div key={complaint.id} className="p-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="text-lg font-medium text-gray-900">{complaint.title}</h3>
                      <p className="mt-1 text-sm text-gray-500">{complaint.description}</p>
                      <div className="mt-2 flex items-center space-x-4 text-sm">
                        <span className="text-gray-500">{complaint.category}</span>
                        <span className="text-gray-500">{new Date(complaint.created_at!).toLocaleDateString()}</span>
                        {complaint.profiles && (
                          <>
                            <span className="text-gray-500">{complaint.profiles.village || 'No Village'}</span>
                            <span className="text-gray-500">{complaint.profiles.state || 'No State'}</span>
                          </>
                        )}
                      </div>
                    </div>
                    <div className={`flex items-center px-3 py-1 rounded-full ${STATUS_COLORS[complaint.status]}`}>
                      <StatusIcon className="w-4 h-4 mr-1" />
                      <span className="text-sm capitalize">{complaint.status.replace('_', ' ')}</span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}