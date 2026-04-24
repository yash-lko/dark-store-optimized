import Layout from '../../components/Layout';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <Layout>
      <div className="notfound">
        <div className="notfound__content">
          <h1>404</h1>
          <h2>Page Not Found</h2>
          <p>Sorry, the page you are looking for does not exist or has been moved.</p>
          <Link to="/" className="notfound__button">Go to Homepage</Link>
        </div>
      </div>
    </Layout>
  );
}

export default NotFound;
