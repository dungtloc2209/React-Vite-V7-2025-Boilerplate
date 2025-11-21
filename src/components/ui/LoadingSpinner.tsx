/**
 * LoadingSpinner - Reusable UI Component
 * Pure presentation component with no logic
 */

interface LoadingSpinnerProps {
  message?: string
}

export default function LoadingSpinner({ message = 'Loading...' }: LoadingSpinnerProps) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <div
        style={{
          display: 'inline-block',
          width: '40px',
          height: '40px',
          border: '4px solid rgba(100, 108, 255, 0.2)',
          borderTopColor: '#646cff',
          borderRadius: '50%',
          animation: 'spin 1s linear infinite',
        }}
      />
      <p style={{ marginTop: '1rem', color: 'rgba(255, 255, 255, 0.7)' }}>{message}</p>
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  )
}
