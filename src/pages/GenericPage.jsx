import { Link } from 'react-router-dom';

const GenericPage = ({ title, description }) => {
  return (
    <div className="generic-page-container">
      <h1 className="generic-page-title">
        {title}
      </h1>
      <p className="generic-page-desc">
        {description}
      </p>
      
      <div className="generic-page-action">
        <Link to="/" className="btn-premium">
          Explore {title}
        </Link>
      </div>
    </div>
  );
};

export default GenericPage;
