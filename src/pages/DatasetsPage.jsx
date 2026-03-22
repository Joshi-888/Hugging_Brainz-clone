import { useState } from 'react';
import SidebarFilter from '../components/SidebarFilter';
import { Search, Database, ArrowDownToLine, User } from 'lucide-react';

const mockDatasets = [
  { id: 1, name: 'HuggingFaceFW/fineweb-edu', task: 'Text Corpus', downloads: 1200000, likes: 3200, updated: 'Update: 1 month ago' },
  { id: 2, name: 'allenai/c4', task: 'Text Corpus', downloads: 850000, likes: 1100, updated: 'Update: 2 years ago' },
  { id: 3, name: 'tatsu-lab/alpaca', task: 'Instruction Responses', downloads: 410000, likes: 2300, updated: 'Update: 1 year ago' },
  { id: 4, name: 'databricks/databricks-dolly-15k', task: 'Instruction Responses', downloads: 350000, likes: 1800, updated: 'Update: 11 months ago' },
  { id: 5, name: 'OpenAssistant/oasst1', task: 'Dialogue', downloads: 280000, likes: 2100, updated: 'Update: 1 year ago' },
  { id: 6, name: 'mnist', task: 'Image Classification', downloads: 5500000, likes: 450, updated: 'Update: 5 years ago' },
  { id: 7, name: 'cifar10', task: 'Image Classification', downloads: 3200000, likes: 310, updated: 'Update: 4 years ago' },
  { id: 8, name: 'imdb', task: 'Text Classification', downloads: 1800000, likes: 420, updated: 'Update: 3 years ago' },
  { id: 9, name: 'squad', task: 'Question Answering', downloads: 2100000, likes: 890, updated: 'Update: 4 years ago' },
];

const formatNumber = (num) => {
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
  return num.toString();
};

const DatasetsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState([]);
  const [sortBy, setSortBy] = useState('Trending');

  const handleFilterToggle = (filterName) => {
    if (selectedFilters.includes(filterName)) {
      setSelectedFilters(selectedFilters.filter(f => f !== filterName));
    } else {
      setSelectedFilters([...selectedFilters, filterName]);
    }
  };

  let filteredDatasets = mockDatasets.filter(ds => 
    ds.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="main-layout">
      <SidebarFilter selectedFilters={selectedFilters} onFilterToggle={handleFilterToggle} />
      
      <main className="content-area">
        <div className="content-header">
          <div className="content-title">
            Datasets <span style={{ color: 'var(--ns-text-secondary)', fontWeight: 400 }}>{filteredDatasets.length.toLocaleString()}</span>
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
            </select>
          </div>
        </div>

        <div className="models-grid">
          {filteredDatasets.map(ds => (
            <a key={ds.id} href="#" className="model-card">
              <div className="model-card-header">
                <Database className="model-card-icon" color="#10b981" />
                <span className="model-card-title">{ds.name}</span>
              </div>
              
              <div className="model-card-tasks">
                <div className="task-tag">
                  {ds.task}
                </div>
              </div>
              
              <div className="model-card-footer">
                <div className="footer-stats">
                  <span className="stat-item">
                    <ArrowDownToLine size={12} />
                    {formatNumber(ds.downloads)}
                  </span>
                  <span className="stat-item">
                    <User size={12} />
                    {formatNumber(ds.likes)}
                  </span>
                </div>
                <span>{ds.updated}</span>
              </div>
            </a>
          ))}
        </div>
      </main>
    </div>
  );
};

export default DatasetsPage;
