import { Link } from 'react-router-dom';

const categories = [
  { slug: 'tutorials', name: 'Tutorials', count: 2, description: 'Step-by-step guides and tutorials' },
  { slug: 'guides', name: 'Guides', count: 2, description: 'In-depth guides and best practices' },
  { slug: 'performance', name: 'Performance', count: 1, description: 'Performance optimization tips' },
];

export default function CategoryList() {
  return (
    <div className="card">
      <h2>Blog Categories</h2>
      <p>Browse posts by category</p>
      
      <div style={{ marginTop: '2rem', textAlign: 'left' }}>
        {categories.map((category) => (
          <div 
            key={category.slug}
            style={{ 
              marginBottom: '1.5rem',
              padding: '1.5rem',
              background: 'rgba(100, 108, 255, 0.1)',
              borderRadius: '8px',
              border: '1px solid rgba(100, 108, 255, 0.3)'
            }}
          >
            <h3 style={{ marginTop: 0, marginBottom: '0.5rem' }}>
              {category.name}
            </h3>
            <p style={{ margin: '0.5rem 0', color: '#888' }}>
              {category.description}
            </p>
            <div style={{ marginTop: '1rem', fontSize: '0.9rem' }}>
              <span style={{ color: '#888' }}>{category.count} posts</span>
              {' • '}
              <Link 
                to={`/blog/categories/${category.slug}`}
                className="link-button"
              >
                View Posts →
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Link to="/blog" className="link-button">
          ← Back to All Posts
        </Link>
      </div>
    </div>
  );
}
