/**
 * ErrorMessage - Reusable UI Component
 * Pure presentation component with no logic
 */

interface ErrorMessageProps {
  title?: string
  message: string
  onRetry?: () => void
}

export default function ErrorMessage({
  title = 'Error',
  message,
  onRetry,
}: ErrorMessageProps) {
  return (
    <div className="card">
      <div
        style={{
          padding: '1rem',
          background: 'rgba(255, 68, 68, 0.1)',
          borderRadius: '8px',
          border: '1px solid rgba(255, 68, 68, 0.3)',
        }}
      >
        <h2 style={{ color: '#ff4444', marginBottom: '0.5rem' }}>❌ {title}</h2>
        <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            style={{
              marginTop: '1rem',
              padding: '0.6rem 1.2rem',
              background: 'rgba(100, 108, 255, 0.2)',
              border: '1px solid #646cff',
              borderRadius: '4px',
              color: 'white',
              cursor: 'pointer',
            }}
          >
            Try Again
          </button>
        )}
      </div>
    </div>
  )
}
