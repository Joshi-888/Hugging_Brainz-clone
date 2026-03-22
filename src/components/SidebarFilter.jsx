import { ChevronDown, Search, Check } from 'lucide-react';

const SidebarFilter = ({ selectedFilters, onFilterToggle }) => {
  const filters = [
    {
      title: 'Tasks',
      items: [
        { name: 'Multimodal', count: '1.2k' },
        { name: 'Computer Vision', count: '45k' },
        { name: 'Natural Language Processing', count: '120k' },
        { name: 'Text Generation', count: '85k' },
        { name: 'Text-to-Image', count: '15k' },
        { name: 'Audio', count: '8.5k' },
        { name: 'Tabular', count: '2.3k' },
      ],
    },
    {
      title: 'Libraries',
      items: [
        { name: 'PyTorch', count: '180k' },
        { name: 'Transformers', count: '95k' },
        { name: 'TensorFlow', count: '30k' },
        { name: 'JAX', count: '8k' },
        { name: 'ONNX', count: '12k' },
        { name: 'Safetensors', count: '250k' },
      ],
    },
    {
      title: 'Languages',
      items: [
        { name: 'English', count: '45k' },
        { name: 'Chinese', count: '12k' },
        { name: 'French', count: '8k' },
        { name: 'Spanish', count: '7k' },
      ],
    },
  ];

  return (
    <aside className="sidebar">
      <div style={{ marginBottom: '1rem', position: 'relative' }}>
        <Search size={14} style={{ position: 'absolute', left: '0.75rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--ns-text-secondary)' }} />
        <input 
          type="text" 
          placeholder="Filter by name" 
          style={{
            width: '100%',
            padding: '0.5rem 0.5rem 0.5rem 2rem',
            border: '1px solid var(--ns-border-color)',
            background: 'var(--ns-search-bg)',
            color: 'var(--ns-text-main)',
            borderRadius: '0.375rem',
            fontSize: '0.875rem'
          }}
        />
      </div>

      {filters.map((section, idx) => (
        <div key={idx} className="filter-section">
          <div className="filter-title">
            <span>{section.title}</span>
            <ChevronDown size={16} />
          </div>
          <div className="filter-list">
            {section.items.map((item, i) => {
              const isSelected = selectedFilters.includes(item.name);
              return (
                <div 
                  key={i} 
                  className={`filter-item ${isSelected ? 'selected' : ''}`}
                  onClick={() => onFilterToggle(item.name)}
                >
                  <div className="filter-item-name">
                    {isSelected && <Check size={14} color="var(--ns-link-blue)" />}
                    <span style={{ fontWeight: isSelected ? '600' : 'normal', color: isSelected ? 'var(--ns-text-main)' : 'inherit' }}>{item.name}</span>
                  </div>
                  <span className="filter-count">{item.count}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </aside>
  );
};

export default SidebarFilter;
