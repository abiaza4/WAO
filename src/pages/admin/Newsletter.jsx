import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Mail, User, Download, Trash2, ArrowLeft, Send } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

const Newsletter = () => {
  const [subscribers, setSubscribers] = useState(() => {
    const saved = localStorage.getItem('wao_newsletter');
    return saved ? JSON.parse(saved) : [
      { id: 1, email: 'john@example.com', date: '2026-04-10' },
      { id: 2, email: 'sarah@example.com', date: '2026-04-08' },
      { id: 3, email: 'michael@example.com', date: '2026-04-05' },
      { id: 4, email: 'emma@example.com', date: '2026-04-01' },
      { id: 5, email: 'david@example.com', date: '2026-03-28' },
    ];
  });

  const [showCompose, setShowCompose] = useState(false);
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');

  const saveSubscribers = (data) => {
    localStorage.setItem('wao_newsletter', JSON.stringify(data));
    setSubscribers(data);
  };

  const exportCSV = () => {
    const csv = ['Email,Date\n', ...subscribers.map(s => `${s.email},${s.date}`)].join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'subscribers.csv';
    a.click();
  };

  const deleteSubscriber = (id) => {
    if (confirm('Remove this subscriber?')) {
      saveSubscribers(subscribers.filter(s => s.id !== id));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="lg:hidden text-secondary hover:bg-gray-100 p-2 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-secondary">Newsletter</h1>
              <p className="text-secondary-light">{subscribers.length} subscribers</p>
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={exportCSV} className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-secondary rounded-lg hover:bg-gray-50">
              <Download className="w-5 h-5" />
              Export CSV
            </button>
            <button onClick={() => setShowCompose(true)} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
              <Send className="w-5 h-5" />
              Compose
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-sm text-secondary-light">Total Subscribers</p>
            <p className="text-3xl font-bold text-secondary mt-1">{subscribers.length}</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-sm text-secondary-light">New This Month</p>
            <p className="text-3xl font-bold text-secondary mt-1">3</p>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-xl shadow-sm p-6">
            <p className="text-sm text-secondary-light">Open Rate</p>
            <p className="text-3xl font-bold text-secondary mt-1">72%</p>
          </motion.div>
        </div>

        {/* Subscribers List */}
        <div className="bg-white rounded-xl shadow-sm">
          <div className="p-6 border-b border-gray-100">
            <h2 className="text-lg font-semibold text-secondary">All Subscribers</h2>
          </div>
          <div className="divide-y divide-gray-100">
            {subscribers.map((sub) => (
              <div key={sub.id} className="p-4 flex items-center justify-between hover:bg-gray-50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-secondary">{sub.email}</p>
                    <p className="text-sm text-gray-400">Added: {sub.date}</p>
                  </div>
                </div>
                <button onClick={() => deleteSubscriber(sub.id)} className="p-2 text-red-600 hover:bg-red-50 rounded-lg">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-secondary">Compose Newsletter</h2>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Subject</label>
                <input type="text" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Newsletter subject..." className="w-full px-4 py-3 border border-gray-300 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Message</label>
                <textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={6} placeholder="Write your newsletter..." className="w-full px-4 py-3 border border-gray-300 rounded-lg" />
              </div>
              <p className="text-sm text-gray-500">Will be sent to {subscribers.length} subscribers</p>
              <div className="flex gap-4 pt-2">
                <button onClick={() => setShowCompose(false)} className="flex-1 px-4 py-3 border border-gray-300 text-secondary rounded-lg">Cancel</button>
                <button onClick={() => { alert('Newsletter sent!'); setShowCompose(false); }} className="flex-1 px-4 py-3 bg-primary text-white rounded-lg">Send Newsletter</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Newsletter;