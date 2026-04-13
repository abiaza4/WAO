import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Users, FileText, Calendar, MessageSquare, TrendingUp, Plus, Eye } from 'lucide-react';
import { programs, blogPosts, events, teamMembers } from '../../data/content';

const StatCard = ({ title, value, icon: Icon, color = 'primary' }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    className="bg-white rounded-xl shadow-sm p-4 sm:p-6"
  >
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs sm:text-sm text-gray-500">{title}</p>
        <p className="text-2xl sm:text-3xl font-bold text-gray-800 mt-1">{value}</p>
      </div>
      <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center shrink-0 ${
        color === 'yellow' ? 'bg-yellow-100' : 
        color === 'red' ? 'bg-red-100' : 
        color === 'green' ? 'bg-green-100' : 
        'bg-rose-50'
      }`}>
        <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
          color === 'yellow' ? 'text-yellow-600' : 
          color === 'red' ? 'text-red-600' : 
          color === 'green' ? 'text-green-600' : 
          'text-rose-600'
        }`} />
      </div>
    </div>
  </motion.div>
);

const QuickAction = ({ title, description, icon: Icon, link, color = 'primary' }) => (
  <Link
    to={link}
    className="bg-white rounded-xl shadow-sm p-4 sm:p-6 hover:shadow-md transition-all group block"
  >
    <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center mb-3 sm:mb-4 ${
      color === 'yellow' ? 'bg-yellow-50 group-hover:bg-yellow-100' : 
      color === 'red' ? 'bg-red-50 group-hover:bg-red-100' : 
      'bg-rose-50 group-hover:bg-rose-100'
    }`}>
      <Icon className={`w-5 h-5 sm:w-6 sm:h-6 ${
        color === 'yellow' ? 'text-yellow-600' : 
        color === 'red' ? 'text-red-600' : 
        'text-rose-600'
      }`} />
    </div>
    <h3 className="font-semibold text-gray-800 text-sm sm:text-base">{title}</h3>
    <p className="text-xs sm:text-sm text-gray-500 mt-1">{description}</p>
  </Link>
);

const Dashboard = () => {
  const [recentMessages, setRecentMessages] = useState([
    { id: 1, name: 'Bishop Edward', subject: 'Program Update Request', date: '2026-04-13', read: false },
    { id: 2, name: 'Mungasa Suzan', subject: 'Event Coordination', date: '2026-04-12', read: true },
    { id: 3, name: 'Arua Magret', subject: 'Volunteer Matters', date: '2026-04-11', read: true },
  ]);

  const unreadCount = recentMessages.filter(m => !m.read).length;

  return (
    <div className="space-y-6 sm:space-y-8" style={{ maxWidth: '1200px' }}>
      {/* Welcome */}
      <div>
        <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Welcome Back!</h1>
        <p className="text-gray-500 mt-1 text-sm sm:text-base">Here's what's happening with your website today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
        <StatCard title="Programs" value={programs.length} icon={FileText} color="primary" />
        <StatCard title="Team Members" value={teamMembers.length} icon={Users} color="yellow" />
        <StatCard title="Events" value={events.length} icon={Calendar} color="red" />
        <StatCard title="Unread Messages" value={unreadCount} icon={MessageSquare} color="green" />
      </div>

      {/* Quick Actions */}
      <div>
        <h2 className="text-lg sm:text-xl font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          <QuickAction 
            title="Add Program" 
            description="Create a new program" 
            icon={Plus} 
            link="/admin/programs" 
            color="primary"
          />
          <QuickAction 
            title="Add Event" 
            description="Create a new event" 
            icon={Plus} 
            link="/admin/events" 
            color="yellow"
          />
          <QuickAction 
            title="Add Team Member" 
            description="Add new team member" 
            icon={Plus} 
            link="/admin/team" 
            color="red"
          />
          <QuickAction 
            title="View Messages" 
            description="Check contact messages" 
            icon={Eye} 
            link="/admin/messages" 
            color="green"
          />
        </div>
      </div>

      {/* Recent Messages */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-gray-100 flex items-center justify-between flex-wrap gap-2">
          <h2 className="text-lg sm:text-xl font-semibold text-gray-800">Recent Messages</h2>
          <Link to="/admin/messages" className="text-rose-600 text-sm hover:underline">
            View all →
          </Link>
        </div>
        <div className="divide-y divide-gray-100">
          {recentMessages.slice(0, 3).map((message) => (
            <div key={message.id} className="p-4 sm:p-6 flex items-center justify-between flex-wrap gap-3 hover:bg-gray-50">
              <div className="flex items-center gap-3 sm:gap-4">
                <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center shrink-0 ${
                  message.read ? 'bg-gray-100' : 'bg-rose-50'
                }`}>
                  <MessageSquare className={`w-4 h-4 sm:w-5 sm:h-4 ${
                    message.read ? 'text-gray-400' : 'text-rose-600'
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-gray-800 text-sm sm:text-base">{message.name}</p>
                  <p className="text-xs sm:text-sm text-gray-500">{message.subject}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs sm:text-sm text-gray-500">{message.date}</p>
                {!message.read && (
                  <span className="text-xs bg-rose-50 text-rose-600 px-2 py-0.5 sm:py-1 rounded-full inline-block mt-1">New</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;