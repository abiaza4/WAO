import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, FileText, ArrowLeft, Eye } from 'lucide-react';
import AdminLayout from '../../components/admin/AdminLayout';
import { blogPosts as initialPosts } from '../../data/content';

const BlogPosts = () => {
  const [posts, setPosts] = useState(() => {
    const saved = localStorage.getItem('wao_blog');
    return saved ? JSON.parse(saved) : initialPosts;
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingPost, setEditingPost] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    body: '',
    image: '',
    author: '',
    category: ''
  });

  const saveToStorage = (data) => {
    localStorage.setItem('wao_blog', JSON.stringify(data));
    setPosts(data);
  };

  const handleDelete = (id) => {
    if (confirm('Delete this post?')) {
      const updated = posts.filter(p => p.id !== id);
      saveToStorage(updated);
    }
  };

  const handleEdit = (post) => {
    setEditingPost(post);
    setFormData({
      title: post.title,
      excerpt: post.excerpt,
      body: post.excerpt,
      image: post.image,
      author: post.author,
      category: post.category
    });
    setShowModal(true);
  };

  const handleNew = () => {
    setEditingPost(null);
    setFormData({ title: '', excerpt: '', body: '', image: '', author: 'WAO Team', category: 'News' });
    setShowModal(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editingPost) {
      const updated = posts.map(p => p.id === editingPost.id ? { ...formData, id: editingPost.id, date: editingPost.date } : p);
      saveToStorage(updated);
    } else {
      const newPost = { ...formData, id: Date.now(), date: new Date().toISOString().split('T')[0] };
      saveToStorage([...posts, newPost]);
    }
    setShowModal(false);
  };

  const filteredPosts = posts.filter(p => p.title.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="flex items-center gap-4">
            <Link to="/admin/dashboard" className="lg:hidden text-secondary hover:bg-gray-100 p-2 rounded-lg">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-secondary">Blog Posts</h1>
              <p className="text-secondary-light">Manage your news and articles</p>
            </div>
          </div>
          <button onClick={handleNew} className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
            <Plus className="w-5 h-5" /> Add Post
          </button>
        </div>

        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input type="text" placeholder="Search posts..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map((post) => (
            <motion.div key={post.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="h-40 bg-gray-100 relative">
                {post.image ? <img src={post.image} alt={post.title} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center"><FileText className="w-12 h-12 text-gray-300" /></div>}
                <span className="absolute top-2 left-2 text-xs bg-white/90 px-2 py-1 rounded">{post.category}</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-secondary mb-1">{post.title}</h3>
                <p className="text-sm text-secondary-light line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between mt-4">
                  <span className="text-xs text-gray-400">{post.date}</span>
                  <div className="flex gap-2">
                    <button onClick={() => handleEdit(post)} className="p-2 bg-gray-100 rounded-lg hover:bg-gray-200"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => handleDelete(post.id)} className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100"><Trash2 className="w-4 h-4" /></button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {filteredPosts.length === 0 && <div className="text-center py-12"><FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" /><p className="text-secondary-light">No posts found</p></div>}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-100"><h2 className="text-xl font-semibold text-secondary">{editingPost ? 'Edit Post' : 'Add New Post'}</h2></div>
            <form onSubmit={handleSave} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-2">Title</label><input type="text" value={formData.title} onChange={(e) => setFormData({ ...formData, title: e.target.value })} required className="w-full px-4 py-3 border rounded-lg" /></div>
                <div><label className="block text-sm font-medium mb-2">Category</label><input type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full px-4 py-3 border rounded-lg" /></div>
              </div>
              <div><label className="block text-sm font-medium mb-2">Excerpt</label><textarea value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} rows={3} className="w-full px-4 py-3 border rounded-lg" /></div>
              <div><label className="block text-sm font-medium mb-2">Image URL</label><input type="url" value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })} placeholder="https://..." className="w-full px-4 py-3 border rounded-lg" /></div>
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 px-4 py-3 border rounded-lg">Cancel</button>
                <button type="submit" className="flex-1 px-4 py-3 bg-primary text-white rounded-lg">{editingPost ? 'Update' : 'Create'}</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AdminLayout>
  );
};

export default BlogPosts;