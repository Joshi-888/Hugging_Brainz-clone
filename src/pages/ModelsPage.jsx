import { useState } from 'react';
import SidebarFilter from '../components/SidebarFilter';
import ModelCard from '../components/ModelCard';
import { Search, SortDesc } from 'lucide-react';

const mockModels = [
  { id: 1, name: 'meta-llama/Meta-Llama-3-8B', task: 'Text Generation', downloads: 2500000, likes: 5200, updated: 'Update: 2 days ago' },
  { id: 2, name: 'stabilityai/stable-diffusion-3-medium', task: 'Text-to-Image', downloads: 1200000, likes: 12000, updated: 'Update: 5 hours ago' },
  { id: 3, name: 'DeepSeek-Coder-V2-Base', task: 'Text Generation', downloads: 500000, likes: 2400, updated: 'Update: 1 month ago' },
  { id: 4, name: 'openai/whisper-large-v3', task: 'Audio', downloads: 8100000, likes: 9100, updated: 'Update: 3 weeks ago' },
  { id: 5, name: 'mistralai/Mistral-7B-Instruct-v0.2', task: 'Text Generation', downloads: 4000000, likes: 8500, updated: 'Update: 2 months ago' },
  { id: 6, name: 'google/gemma-2-9b-it', task: 'Text Generation', downloads: 1500000, likes: 6700, updated: 'Update: 1 day ago' },
  { id: 7, name: 'Qwen/Qwen2-72B-Instruct', task: 'Text Generation', downloads: 900000, likes: 4200, updated: 'Update: 1 week ago' },
  { id: 8, name: 'microsoft/Phi-3-mini-4k-instruct', task: 'Text Generation', downloads: 2100000, likes: 7800, updated: 'Update: 3 days ago' },
  { id: 9, name: 'bert-base-uncased', task: 'Natural Language Processing', downloads: 25000000, likes: 4500, updated: 'Update: 4 years ago' },
  { id: 10, name: 'Kwai-Kolors/Kolors', task: 'Text-to-Image', downloads: 150000, likes: 1100, updated: 'Update: 2 hours ago' },
  { id: 11, name: 'facebook/bart-large-cnn', task: 'Natural Language Processing', downloads: 5500000, likes: 3100, updated: 'Update: 2 years ago' },
  { id: 12, name: 'sentence-transformers/all-MiniLM-L6-v2', task: 'Natural Language Processing', downloads: 32000000, likes: 6200, updated: 'Update: 1 year ago' },
  { id: 13, name: 'distilbert/distilbert-base-uncased', task: 'Natural Language Processing', downloads: 18000000, likes: 5800, updated: 'Update: 3 years ago' },
  { id: 14, name: 'microsoft/resnet-50', task: 'Computer Vision', downloads: 8000000, likes: 2100, updated: 'Update: 5 years ago' },
  { id: 15, name: 'google/vit-base-patch16-224', task: 'Computer Vision', downloads: 4200000, likes: 3500, updated: 'Update: 2 years ago' },
];

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};

const ModelsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [sortBy, setSortBy] = useState('Trending'); // Trending, Most Downloads, Most Likes

  const handleFilterToggle = (filterName) => {
    if (selectedFilters.includes(filterName)) {
      setSelectedFilters(selectedFilters.filter(f => f !== filterName));
    } else {
      setSelectedFilters([...selectedFilters, filterName]);
    }
  };

  let filteredModels = mockModels.filter(model => 
    model.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedFilters.length > 0) {
    filteredModels = filteredModels.filter(model => {
      // currently mapping filters to task type for demo purposes
      return selectedFilters.includes(model.task);
    });
  }

  // Sorting
  if (sortBy === 'Most Downloads') {
    filteredModels.sort((a, b) => b.downloads - a.downloads);
  } else if (sortBy === 'Most Likes') {
    filteredModels.sort((a, b) => b.likes - a.likes);
  } else {
    // Trending (mock by id or just random, we'll use a mix of likes/downloads just for sorting visual)
    filteredModels.sort((a, b) => (b.likes * 2 + b.downloads) - (a.likes * 2 + a.downloads));
  }

  return (
    <div className="main-layout">
      <SidebarFilter selectedFilters={selectedFilters} onFilterToggle={handleFilterToggle} />
      
      <main className="content-area">
        <div className="content-header">
          <div className="content-title">
            Models <span style={{ color: 'var(--ns-text-secondary)', fontWeight: 400 }}>{filteredModels.length.toLocaleString()}</span>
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
            
            <select 
              className="sort-dropdown"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
            >
              <option value="Trending">Sort: Trending</option>
              <option value="Most Downloads">Sort: Most Downloads</option>
              <option value="Most Likes">Sort: Most Likes</option>
            </select>
          </div>
        </div>
        
        {selectedFilters.length > 0 && (
          <div style={{ marginBottom: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {selectedFilters.map(filter => (
              <span key={filter} className="task-tag" style={{ border: '1px solid var(--ns-border-color)' }}>
                {filter}
                <button onClick={() => handleFilterToggle(filter)} style={{ marginLeft: '0.25rem', color: 'var(--ns-text-secondary)', cursor: 'pointer' }}>×</button>
              </span>
            ))}
            <button onClick={() => setSelectedFilters([])} style={{ fontSize: '0.875rem', color: 'var(--ns-link-blue)' }}>Clear all</button>
          </div>
        )}

        <div className="models-grid">
          {filteredModels.map(model => (
            <ModelCard key={model.id} model={{...model, downloads: formatNumber(model.downloads), likes: formatNumber(model.likes)}} />
          ))}
          {filteredModels.length === 0 && (
            <div style={{ gridColumn: '1 / -1', padding: '3rem', textAlign: 'center', color: 'var(--ns-text-secondary)' }}>
              No models found matching your criteria.
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default ModelsPage;
