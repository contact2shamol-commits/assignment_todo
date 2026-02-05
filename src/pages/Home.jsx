import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div style={{
      textAlign: 'center',
      marginTop: '50px',
      fontFamily: "'Segoe UI', 'Arial', sans-serif",
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      minHeight: '100vh',
      padding: '40px 20px',
      color: 'white'
    }}>
      {/* Animated Header */}
      <div style={{
        marginBottom: '40px',
        animation: 'fadeInDown 1s ease-out'
      }}>
        <h1 style={{
          fontSize: '3.5rem',
          fontWeight: '800',
          marginBottom: '20px',
          background: 'linear-gradient(45deg, #ff6b6b, #ffd93d, #4facfe)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          textShadow: '0 0 30px rgba(255, 107, 107, 0.3)'
        }}>
          Welcome to Explorer App
        </h1>
        <p style={{
          fontSize: '1.3rem',
          color: 'rgba(255, 255, 255, 0.9)',
          maxWidth: '600px',
          margin: '0 auto',
          lineHeight: '1.6'
        }}>
          Manage your Todos and read Posts easily.
        </p>
      </div>

      {/* Student Info Card */}
      <div style={{
        background: 'rgba(255, 255, 255, 0.1)',
        backdropFilter: 'blur(10px)',
        borderRadius: '20px',
        padding: '30px',
        maxWidth: '500px',
        margin: '0 auto 40px',
        border: '1px solid rgba(255, 255, 255, 0.2)',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.2)',
        animation: 'fadeInUp 1s ease-out 0.3s both'
      }}>
        <div style={{
          fontSize: '24px',
          marginBottom: '15px',
          color: '#ffd93d'
        }}>
          📚 Assignment Details
        </div>
        <div style={{
          background: 'rgba(255, 255, 255, 0.05)',
          borderRadius: '15px',
          padding: '20px',
          textAlign: 'left'
        }}>
          <div style={{ marginBottom: '10px' }}>
            <span style={{ color: '#4facfe', fontWeight: '600' }}>Name:</span>
            <span style={{ marginLeft: '10px', fontSize: '1.1rem' }}>Mohamad Ali Shamol</span>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <span style={{ color: '#4facfe', fontWeight: '600' }}>Class Roll:</span>
            <span style={{ marginLeft: '10px', fontSize: '1.1rem' }}>8</span>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <span style={{ color: '#4facfe', fontWeight: '600' }}>Submitted To:</span>
            <span style={{ marginLeft: '10px', fontSize: '1.1rem' }}>Muktar Mridha Sir</span>
          </div>
          <div style={{ marginBottom: '10px' }}>
            <span style={{ color: '#4facfe', fontWeight: '600' }}>Course:</span>
            <span style={{ marginLeft: '10px', fontSize: '1.1rem' }}>React Assignment</span>
          </div>
        </div>
      </div>

      {/* Feature Cards */}
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '30px',
        maxWidth: '800px',
        margin: '0 auto 50px',
        padding: '0 20px'
      }}>
        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          animation: 'fadeInLeft 1s ease-out 0.5s both'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px)';
          e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}>
          <div style={{
            fontSize: '50px',
            marginBottom: '20px',
            color: '#ff6b6b'
          }}>
            ✅
          </div>
          <h3 style={{
            margin: '0 0 10px 0',
            color: 'white',
            fontSize: '1.5rem'
          }}>
            Todo Management
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.95rem',
            lineHeight: '1.5'
          }}>
            Create, update, and manage your daily tasks efficiently
          </p>
        </div>

        <div style={{
          background: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '20px',
          padding: '30px',
          border: '1px solid rgba(255, 255, 255, 0.2)',
          backdropFilter: 'blur(10px)',
          transition: 'all 0.3s ease',
          cursor: 'pointer',
          animation: 'fadeInRight 1s ease-out 0.7s both'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-10px)';
          e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }}>
          <div style={{
            fontSize: '50px',
            marginBottom: '20px',
            color: '#4facfe'
          }}>
            📝
          </div>
          <h3 style={{
            margin: '0 0 10px 0',
            color: 'white',
            fontSize: '1.5rem'
          }}>
            Post Explorer
          </h3>
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            fontSize: '0.95rem',
            lineHeight: '1.5'
          }}>
            Browse, read, and explore interesting posts and articles
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div style={{
        display: 'flex',
        gap: '25px',
        justifyContent: 'center',
        flexWrap: 'wrap',
        maxWidth: '600px',
        margin: '0 auto',
        animation: 'fadeInUp 1s ease-out 0.9s both'
      }}>
        <Link to="/todos" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'linear-gradient(45deg, #ff6b6b, #ff8e8e)',
            color: 'white',
            border: 'none',
            padding: '18px 40px',
            fontSize: '1.1rem',
            fontWeight: '600',
            borderRadius: '50px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 5px 15px rgba(255, 107, 107, 0.4)',
            minWidth: '200px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(255, 107, 107, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 5px 15px rgba(255, 107, 107, 0.4)';
          }}>
            <span style={{ fontSize: '24px' }}>📋</span>
            Go to Todos
          </button>
        </Link>

        <Link to="/posts" style={{ textDecoration: 'none' }}>
          <button style={{
            background: 'linear-gradient(45deg, #4facfe, #00f2fe)',
            color: 'white',
            border: 'none',
            padding: '18px 40px',
            fontSize: '1.1rem',
            fontWeight: '600',
            borderRadius: '50px',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 5px 15px rgba(79, 172, 254, 0.4)',
            minWidth: '200px'
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = 'scale(1.05)';
            e.currentTarget.style.boxShadow = '0 10px 25px rgba(79, 172, 254, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = 'scale(1)';
            e.currentTarget.style.boxShadow = '0 5px 15px rgba(79, 172, 254, 0.4)';
          }}>
            <span style={{ fontSize: '24px' }}>📰</span>
            Go to Posts
          </button>
        </Link>
      </div>

      {/* Tech Stack */}
      <div style={{
        marginTop: '50px',
        padding: '30px',
        background: 'rgba(255, 255, 255, 0.05)',
        borderRadius: '20px',
        maxWidth: '600px',
        margin: '50px auto 0',
        backdropFilter: 'blur(10px)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        animation: 'fadeIn 1s ease-out 1.1s both'
      }}>
        <h3 style={{
          color: '#ffd93d',
          marginBottom: '20px',
          fontSize: '1.5rem'
        }}>
          🚀 Built With
        </h3>
        <div style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '20px',
          flexWrap: 'wrap'
        }}>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '10px 20px',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem'
          }}>
            <span style={{ color: '#61dafb' }}>⚛️</span> React
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '10px 20px',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem'
          }}>
            <span style={{ color: '#764ba2' }}>🔄</span> React Router
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '10px 20px',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem'
          }}>
            <span style={{ color: '#ff6b6b' }}>🎨</span> CSS3
          </div>
          <div style={{
            background: 'rgba(255, 255, 255, 0.1)',
            padding: '10px 20px',
            borderRadius: '30px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            fontSize: '0.9rem'
          }}>
            <span style={{ color: '#00f2fe' }}>📡</span> REST API
          </div>
        </div>
      </div>

      {/* Footer */}
      <div style={{
        marginTop: '40px',
        padding: '20px',
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: '0.9rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)'
      }}>
        <p>React Assignment | Todos & Posts Explorer App</p>
        <p style={{ marginTop: '10px' }}>
          Made with ❤️ by Mohamad Ali Shamol | Class Roll: 8
        </p>
      </div>

      {/* CSS Animations */}
      <style>
        {`
          @keyframes fadeInDown {
            from {
              opacity: 0;
              transform: translateY(-30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
          
          @keyframes fadeInLeft {
            from {
              opacity: 0;
              transform: translateX(-30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes fadeInRight {
            from {
              opacity: 0;
              transform: translateX(30px);
            }
            to {
              opacity: 1;
              transform: translateX(0);
            }
          }
          
          @keyframes fadeIn {
            from {
              opacity: 0;
            }
            to {
              opacity: 1;
            }
          }
          
          /* Responsive Design */
          @media (max-width: 768px) {
            h1 {
              font-size: 2.5rem !important;
            }
            
            .feature-cards {
              grid-template-columns: 1fr !important;
            }
            
            .buttons-container {
              flex-direction: column !important;
              align-items: center !important;
            }
            
            button {
              width: 100% !important;
              max-width: 300px !important;
            }
          }
          
          @media (max-width: 480px) {
            h1 {
              font-size: 2rem !important;
            }
            
            .student-info {
              padding: 20px !important;
            }
            
            .tech-stack > div {
              flex-direction: column !important;
              gap: 10px !important;
            }
          }
        `}
      </style>
    </div>
  );
}

export default Home;