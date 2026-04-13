import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageSquare, Check, Trash2, Mail, User, ArrowLeft, Send } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';

const Messages = () => {
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('wao_messages');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: 'John Doe', email: 'john@example.com', subject: 'Donation Inquiry', message: 'I would like to make a donation to support your programs. How can I help?', date: '2026-04-13', read: false },
      { id: 2, name: 'Sarah Smith', email: 'sarah@example.com', subject: 'Volunteer Application', message: 'I am interested in volunteering with WAO. What opportunities are available?', date: '2026-04-12', read: true },
      { id: 3, name: 'Michael Brown', email: 'michael@example.com', subject: 'Partnership Proposal', message: 'Our organization would like to partner with WAO for a new initiative in Juba.', date: '2026-04-11', read: true },
    ];
  });
  const [selectedMessage, setSelectedMessage] = useState(null);
  const [replyModal, setReplyModal] = useState(false);
  const [replyText, setReplyText] = useState('');

  const saveToStorage = (data) => {
    localStorage.setItem('wao_messages', JSON.stringify(data));
    setMessages(data);
  };

  const markAsRead = (id) => {
    const updated = messages.map(m => m.id === id ? { ...m, read: true } : m);
    saveToStorage(updated);
  };

  const markAllRead = () => {
    const updated = messages.map(m => ({ ...m, read: true }));
    saveToStorage(updated);
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this message?')) {
      const updated = messages.filter(m => m.id !== id);
      saveToStorage(updated);
    }
  };

  const handleReply = (message) => {
    setSelectedMessage(message);
    setReplyModal(true);
    markAsRead(message.id);
  };

  const sendReply = () => {
    alert(`Reply sent to ${selectedMessage.email}`);
    setReplyModal(false);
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
              <h1 className="text-2xl font-bold text-secondary">Messages</h1>
              <p className="text-secondary-light">{messages.filter(m => !m.read).length} unread messages</p>
            </div>
          </div>
          <button onClick={markAllRead} className="px-4 py-2 border border-gray-300 text-secondary rounded-lg hover:bg-gray-50">
            Mark all as read
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Messages List */}
          <div className="lg:col-span-1 bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="divide-y divide-gray-100">
              {messages.map((message) => (
                <button
                  key={message.id}
                  onClick={() => setSelectedMessage(message)}
                  className={`w-full p-4 text-left hover:bg-gray-50 ${selectedMessage?.id === message.id ? 'bg-primary/5 border-l-4 border-primary' : ''}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <User className="w-4 h-4 text-gray-400" />
                        <span className="font-medium text-secondary truncate">{message.name}</span>
                        {!message.read && <span className="w-2 h-2 bg-primary rounded-full"></span>}
                      </div>
                      <p className="text-sm text-secondary truncate mt-1">{message.subject}</p>
                      <p className="text-xs text-gray-400 mt-1">{message.date}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Message Detail */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-sm">
            {selectedMessage ? (
              <div className="h-full flex flex-col">
                <div className="p-6 border-b border-gray-100">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-lg font-semibold text-secondary">{selectedMessage.subject}</h3>
                      <div className="flex items-center gap-4 mt-2 text-sm text-secondary-light">
                        <span className="flex items-center gap-1"><User className="w-4 h-4" />{selectedMessage.name}</span>
                        <span className="flex items-center gap-1"><Mail className="w-4 h-4" />{selectedMessage.email}</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button onClick={() => handleReply(selectedMessage)} className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20">
                        <Send className="w-5 h-5" />
                      </button>
                      <button onClick={() => handleDelete(selectedMessage.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
                <div className="p-6 flex-1 overflow-auto">
                  <p className="text-secondary-light whitespace-pre-wrap">{selectedMessage.message}</p>
                </div>
              </div>
            ) : (
              <div className="h-full flex items-center justify-center">
                <div className="text-center">
                  <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-secondary-light">Select a message to view</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Reply Modal */}
      {replyModal && selectedMessage && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-xl w-full max-w-lg">
            <div className="p-6 border-b border-gray-100">
              <h2 className="text-xl font-semibold text-secondary">Reply to {selectedMessage.name}</h2>
              <p className="text-sm text-secondary-light mt-1">To: {selectedMessage.email}</p>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-secondary mb-2">Your Message</label>
                <textarea value={replyText} onChange={(e) => setReplyText(e.target.value)} rows={6} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary" placeholder="Write your reply..." />
              </div>
              <div className="flex gap-4">
                <button onClick={() => setReplyModal(false)} className="flex-1 px-4 py-3 border border-gray-300 text-secondary rounded-lg">Cancel</button>
                <button onClick={sendReply} className="flex-1 px-4 py-3 bg-primary text-white rounded-lg">Send Reply</button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default Messages;