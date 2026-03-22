import { useState } from 'react';
import SidebarFilter from '../components/SidebarFilter';
import { Search, MonitorPlay, User, KeySquare } from 'lucide-react';

const mockSpaces = [
  { id: 1, name: 'lmsys/chatbot-arena-leaderboard', task: 'Leaderboard', hardware: 'A10G', likes: 14500, updated: 'Update: 1 hour ago' },
  { id: 2, name: 'google/sd3-medium', task: 'Text-to-Image', hardware: 'T4', likes: 3200, updated: 'Update: 3 days ago' },
  { id: 3, name: 'Qwen/Qwen2-72B-Demo', task: 'Chat', hardware: 'A100', likes: 2100, updated: 'Update: 2 weeks ago' },
  { id: 4, name: 'allenai/WildChat', task: 'Research', hardware: 'CPU', likes: 850, updated: 'Update: 1 month ago' },
  { id: 5, name: 'Kwai-Kolors/Kolors-Virtual-Try-On', task: 'Image-to-Image', hardware: 'A10G', likes: 6700, updated: 'Update: 4 hours ago' },
  { id: 6, name: 'facebook/MusicGen', task: 'Text-to-Audio', hardware: 'T4', likes: 12000, updated: 'Update: 8 months ago' }
];

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};

const SpacesPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);

  const handleFilterToggle = (filterName) => {
    if (selectedFilters.includes(filterName)) {
      setSelectedFilters(selectedFilters.filter(f => f !== filterName));
    } else {
      setSelectedFilters([...selectedFilters, filterName]);
    }
  };

  let filteredSpaces = mockSpaces.filter(sp => 
    sp.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="main-layout">
      <SidebarFilter selectedFilters={selectedFilters} onFilterToggle={handleFilterToggle} />
      
      <main className="content-area">
        <div className="content-header">
          <div className="content-title">
            Spaces <span style={{ color: 'var(--ns-text-secondary)', fontWeight: 400 }}>{filteredSpaces.length.toLocaleString()}</span>
          </div>
          
          <div className="content-controls">
            <div className="nav-search" style={{ width: '300px' }}>
              <Search size={16} />
              <input 
                type="text" 
                placeholder="Filter by name" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="models-grid">
          {filteredSpaces.map(sp => (
            <a key={sp.id} href="#" className="model-card">
              <div className="model-card-header">
                <MonitorPlay className="model-card-icon" color="#3b82f6" />
                <span className="model-card-title">{sp.name}</span>
              </div>
              
              <div className="model-card-tasks">
                <div className="task-tag">
                  {sp.task}
                </div>
                <div className="task-tag" style={{ border: '1px solid var(--ns-border-color)' }}>
                  <KeySquare size={12} style={{ marginRight: '0.2rem' }} /> {sp.hardware}
                </div>
              </div>
              
              <div className="model-card-footer">
                <div className="footer-stats">
                  <span className="stat-item">
                    <User size={12} />
                    {formatNumber(sp.likes)}
                  </span>
                </div>
                <span>{sp.updated}</span>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default SpacesPage;
