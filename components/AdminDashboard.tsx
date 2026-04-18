import React, { useState, useEffect } from 'react';
import { useSupabase } from '../contexts/SupabaseContext';
import { supabase, handleSupabaseError } from '../lib/supabase';
import { MenuItem, BlogPost, Review } from '../types';
import { Plus, Edit2, Trash2, X, Save, LogOut, LayoutGrid, FileText, Image as ImageIcon, Star, Settings } from 'lucide-react';

type AdminTab = 'menu' | 'blog' | 'gallery' | 'reviews';

const AdminDashboard: React.FC = () => {
  const { user, isAdmin, loading, login, logout } = useSupabase();
  const [activeTab, setActiveTab] = useState<AdminTab>('menu');
  
  // States for different data
  const [menuItems, setMenuItems] = useState<MenuItem[]>([]);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [galleryImages, setGalleryImages] = useState<{id: string, src: string, alt?: string}[]>([]);
  const [reviews, setReviews] = useState<Review[]>([]);

  const [isEditing, setIsEditing] = useState(false);
  
  // Generic current item for editing
  const [currentItem, setCurrentItem] = useState<any>(null);

  useEffect(() => {
    if (!isAdmin) return;

    const fetchData = async () => {
      // Fetch Menu
      const { data: menuData } = await supabase.from('menu_items').select('*').order('name');
      if (menuData) setMenuItems(menuData);

      // Fetch Blog
      const { data: blogData } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false });
      if (blogData) setBlogPosts(blogData);

      // Fetch Gallery
      const { data: galleryData } = await supabase.from('gallery_images').select('*');
      if (galleryData) setGalleryImages(galleryData);

      // Fetch Reviews
      const { data: reviewData } = await supabase.from('reviews').select('*').order('created_at', { ascending: false });
      if (reviewData) setReviews(reviewData);
    };

    fetchData();

    // Set up realtime subscriptions
    const channels = [
      supabase.channel('menu_changes').on('postgres_changes', { event: '*', schema: 'public', table: 'menu_items' }, () => fetchData()).subscribe(),
      supabase.channel('blog_changes').on('postgres_changes', { event: '*', schema: 'public', table: 'blog_posts' }, () => fetchData()).subscribe(),
      supabase.channel('gallery_changes').on('postgres_changes', { event: '*', schema: 'public', table: 'gallery_images' }, () => fetchData()).subscribe(),
      supabase.channel('review_changes').on('postgres_changes', { event: '*', schema: 'public', table: 'reviews' }, () => fetchData()).subscribe(),
    ];

    return () => {
      channels.forEach(channel => supabase.removeChannel(channel));
    };
  }, [isAdmin]);

  if (loading) return <div className="min-h-screen flex items-center justify-center bg-brand-dark text-white">Načítání...</div>;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark">
        <div className="bg-brand-surface p-8 rounded-2xl shadow-2xl border border-gray-800 text-center max-w-md w-full">
          <h1 className="text-3xl font-heading font-bold text-white mb-6">Admin Panel</h1>
          <p className="text-gray-400 mb-8">Pro přístup k administraci se prosím přihlaste.</p>
          <button 
            onClick={login}
            className="w-full bg-brand-orange hover:bg-orange-600 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
          >
            Přihlásit se přes Google
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brand-dark">
        <div className="bg-brand-surface p-8 rounded-2xl shadow-2xl border border-gray-800 text-center max-w-md w-full">
          <h1 className="text-3xl font-heading font-bold text-white mb-6">Přístup odepřen</h1>
          <p className="text-gray-400 mb-8">Nemáte oprávnění k přístupu do této sekce.</p>
          <button 
            onClick={logout}
            className="w-full bg-brand-red hover:bg-red-600 text-white font-bold py-3 rounded-xl transition-colors"
          >
            Odhlásit se
          </button>
        </div>
      </div>
    );
  }

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const tableMap: Record<AdminTab, string> = {
      menu: 'menu_items',
      blog: 'blog_posts',
      gallery: 'gallery_images',
      reviews: 'reviews'
    };
    
    const table = tableMap[activeTab];

    try {
      if (currentItem.id) {
        const { id, created_at, ...data } = currentItem;
        const { error } = await supabase.from(table).update(data).eq('id', id);
        if (error) throw error;
      } else {
        const { error } = await supabase.from(table).insert([currentItem]);
        if (error) throw error;
      }
      setIsEditing(false);
      setCurrentItem(null);
    } catch (error) {
      handleSupabaseError(error, currentItem?.id ? 'update' : 'create', table);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Opravdu chcete tuto položku smazat?')) return;
    const tableMap: Record<AdminTab, string> = {
      menu: 'menu_items',
      blog: 'blog_posts',
      gallery: 'gallery_images',
      reviews: 'reviews'
    };
    const table = tableMap[activeTab];
    
    try {
      const { error } = await supabase.from(table).delete().eq('id', id);
      if (error) throw error;
    } catch (error) {
      handleSupabaseError(error, 'delete', `${table}/${id}`);
    }
  };

  const openNewItem = () => {
    const templates: Record<AdminTab, any> = {
      menu: { name: '', description: '', price: 0, category: 'kebab', image: '', tags: [] },
      blog: { title: '', slug: '', content: '', excerpt: '', cover_image: '', published: true },
      gallery: { src: '', alt: '' },
      reviews: { name: '', rating: 5, text: '', date: 'Dnes' }
    };
    setCurrentItem(templates[activeTab]);
    setIsEditing(true);
  };

  return (
    <div className="min-h-screen bg-brand-dark text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-heading font-bold mb-2">Administrace</h1>
            <p className="text-gray-400">Přihlášen jako {user.email}</p>
          </div>
          <div className="flex gap-4">
            <button 
              onClick={openNewItem}
              className="bg-brand-orange hover:bg-orange-600 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors"
            >
              <Plus size={20} /> Přidat
            </button>
            <button 
              onClick={logout}
              className="bg-gray-800 hover:bg-gray-700 text-white px-6 py-2 rounded-xl font-bold flex items-center gap-2 transition-colors"
            >
              <LogOut size={20} /> Odhlásit
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-brand-surface p-1 rounded-2xl mb-12 overflow-x-auto no-scrollbar border border-gray-800">
          {[
            { id: 'menu', label: 'Menu', icon: LayoutGrid },
            { id: 'blog', label: 'Blog', icon: FileText },
            { id: 'gallery', label: 'Galerie', icon: ImageIcon },
            { id: 'reviews', label: 'Recenze', icon: Star },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as AdminTab)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id ? 'bg-white text-brand-dark shadow-lg' : 'text-gray-400 hover:text-white'
              }`}
            >
              <tab.icon size={18} />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content Lists */}
        {activeTab === 'menu' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map(item => (
              <div key={item.id} className="bg-brand-surface rounded-2xl overflow-hidden border border-gray-800">
                <div className="h-40 relative">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  <div className="absolute top-2 right-2 flex gap-2">
                    <button onClick={() => { setCurrentItem(item); setIsEditing(true); }} className="bg-brand-surface/80 p-2 rounded-lg"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(item.id)} className="bg-brand-surface/80 p-2 rounded-lg text-brand-red"><Trash2 size={16} /></button>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-center mb-1"><h3 className="font-bold">{item.name}</h3><span>{item.price} Kč</span></div>
                  <p className="text-xs text-gray-500 line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'blog' && (
          <div className="space-y-4">
            {blogPosts.map(post => (
              <div key={post.id} className="bg-brand-surface p-4 rounded-2xl border border-gray-800 flex justify-between items-center">
                <div className="flex gap-4 items-center">
                  <img src={post.cover_image} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <h3 className="font-bold">{post.title}</h3>
                    <p className="text-xs text-brand-orange">/{post.slug} • {post.published ? 'Publikováno' : 'Návrh'}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setCurrentItem(post); setIsEditing(true); }} className="p-2 hover:bg-white/10 rounded-lg"><Edit2 size={20} /></button>
                  <button onClick={() => handleDelete(post.id)} className="p-2 hover:bg-brand-red/10 text-brand-red rounded-lg"><Trash2 size={20} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'gallery' && (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages.map(img => (
              <div key={img.id} className="aspect-square relative group rounded-xl overflow-hidden">
                <img src={img.src} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <button onClick={() => { setCurrentItem(img); setIsEditing(true); }} className="p-2 bg-white text-black rounded-lg"><Edit2 size={16} /></button>
                  <button onClick={() => handleDelete(img.id)} className="p-2 bg-brand-red text-white rounded-lg"><Trash2 size={16} /></button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'reviews' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {reviews.map(rev => (
              <div key={rev.id} className="bg-brand-surface p-4 rounded-2xl border border-gray-800">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h3 className="font-bold">{rev.name}</h3>
                    <div className="flex text-brand-orange">{Array(rev.rating).fill(<Star size={12} fill="currentColor" />)}</div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => { setCurrentItem(rev); setIsEditing(true); }} className="p-1 hover:text-brand-orange"><Edit2 size={16} /></button>
                    <button onClick={() => handleDelete(rev.id)} className="p-1 hover:text-brand-red"><Trash2 size={16} /></button>
                  </div>
                </div>
                <p className="text-sm text-gray-400">"{rev.text}"</p>
              </div>
            ))}
          </div>
        )}
      </div>

      {isEditing && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-brand-surface w-full max-w-3xl rounded-3xl border border-gray-800 overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-gray-800 flex justify-between items-center bg-brand-darker">
              <h2 className="text-2xl font-bold">{currentItem.id ? 'Upravit' : 'Přidat nový'} ({activeTab})</h2>
              <button onClick={() => setIsEditing(false)} className="text-gray-400 hover:text-white"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSave} className="p-8 space-y-6 max-h-[80vh] overflow-y-auto custom-scrollbar">
              {/* Menu Form */}
              {activeTab === 'menu' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Název</label>
                    <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.name} onChange={e => setCurrentItem({...currentItem, name: e.target.value})} /></div>
                    <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Cena (Kč)</label>
                    <input required type="number" className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.price} onChange={e => setCurrentItem({...currentItem, price: Number(e.target.value)})} /></div>
                  </div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Kategorie</label>
                  <select className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.category} onChange={e => setCurrentItem({...currentItem, category: e.target.value})}>
                    <option value="kebab">Kebab</option><option value="burger">Burger</option><option value="box">Box</option><option value="sides">Přílohy</option><option value="drinks">Nápoje</option>
                  </select></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Popis</label>
                  <textarea className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3 h-24" value={currentItem.description} onChange={e => setCurrentItem({...currentItem, description: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">URL Obrázku</label>
                  <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.image} onChange={e => setCurrentItem({...currentItem, image: e.target.value})} /></div>
                </div>
              )}

              {/* Blog Form */}
              {activeTab === 'blog' && (
                <div className="space-y-4">
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Název článku</label>
                  <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.title} onChange={e => setCurrentItem({...currentItem, title: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Slug (URL část)</label>
                  <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.slug} onChange={e => setCurrentItem({...currentItem, slug: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Perex (krátký popisek)</label>
                  <textarea className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3 h-20" value={currentItem.excerpt} onChange={e => setCurrentItem({...currentItem, excerpt: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Obsah (Markdown/Text)</label>
                  <textarea className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3 h-48" value={currentItem.content} onChange={e => setCurrentItem({...currentItem, content: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">URL Náhledového obrázku</label>
                  <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.cover_image} onChange={e => setCurrentItem({...currentItem, cover_image: e.target.value})} /></div>
                  <div className="flex items-center gap-2">
                    <input type="checkbox" checked={currentItem.published} onChange={e => setCurrentItem({...currentItem, published: e.target.checked})} />
                    <label>Publikovat</label>
                  </div>
                </div>
              )}

              {/* Gallery Form */}
              {activeTab === 'gallery' && (
                <div className="space-y-4">
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">URL Obrázku</label>
                  <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.src} onChange={e => setCurrentItem({...currentItem, src: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Alt popisek</label>
                  <input className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.alt} onChange={e => setCurrentItem({...currentItem, alt: e.target.value})} /></div>
                </div>
              )}

              {/* Review Form */}
              {activeTab === 'reviews' && (
                <div className="space-y-4">
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Jméno</label>
                  <input required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.name} onChange={e => setCurrentItem({...currentItem, name: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Hodnocení (1-5)</label>
                  <input required type="number" min="1" max="5" className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.rating} onChange={e => setCurrentItem({...currentItem, rating: Number(e.target.value)})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Text recenze</label>
                  <textarea required className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3 h-24" value={currentItem.text} onChange={e => setCurrentItem({...currentItem, text: e.target.value})} /></div>
                  <div><label className="block text-xs uppercase text-gray-500 font-bold mb-1">Datum</label>
                  <input className="w-full bg-brand-dark border border-gray-800 rounded-xl px-4 py-3" value={currentItem.date} onChange={e => setCurrentItem({...currentItem, date: e.target.value})} /></div>
                </div>
              )}

              <div className="pt-8 flex gap-4">
                <button type="submit" className="flex-1 bg-brand-orange hover:bg-orange-600 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2"><Save size={20} /> Uložit změny</button>
                <button type="button" onClick={() => setIsEditing(false)} className="flex-1 bg-gray-800 hover:bg-gray-700 text-white font-bold py-4 rounded-xl">Storno</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
