import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/navbar';
import { Feed } from './components/feed';
import { VideoDetail } from './home/video-detail';
import { SearchFeed } from './home/search-feed';
import Footer from './components/footer';
import Sidebar from './components/sidebar';

export default function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // Telefonda boshida yopiq turadi
  const [selectedCategory, setSelectedCategory] = useState('New');

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar onToggleSidebar={toggleSidebar} />
      
      <div className="flex flex-1 overflow-hidden relative">
        <Sidebar 
          isOpen={isSidebarOpen} 
          selectedCategory={selectedCategory} 
          setSelectedCategory={setSelectedCategory} 
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <div className="flex-1 flex flex-col overflow-y-auto">
          <main className="flex-1 p-2 sm:p-6">
            <Routes>
              <Route path="/" element={<Feed selectedCategory={selectedCategory} />} />
              <Route path="/watch/:id" element={<VideoDetail />} />
              <Route path="/search/:searchTerm" element={<SearchFeed />} />
            </Routes>
          </main>

          <Footer />
        </div>
      </div>
    </div>
  );
}