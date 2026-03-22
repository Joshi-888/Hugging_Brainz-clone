import { Box, User, ArrowDownToLine } from 'lucide-react';
import { Link } from 'react-router-dom';

const ModelCard = ({ model }) => {
  return (
    <Link to={`/chat/${model.name}`} state={{ task: model.task }} className="model-card">
      <div className="model-card-header">
        <Box className="model-card-icon" />
        <span className="model-card-title">{model.name}</span>
      </div>
      
      <div className="model-card-tasks">
        <div className="task-tag">
          {model.task}
        </div>
      </div>
      
      <div className="model-card-footer">
        <div className="footer-stats">
          <span className="stat-item">
            <ArrowDownToLine size={12} />
            {model.downloads}
          </span>
          <span className="stat-item">
            <User size={12} />
            {model.likes}
          </span>
        </div>
        <span>{model.updated}</span>
      </div>
    </Link>
  );
};

export default ModelCard;
