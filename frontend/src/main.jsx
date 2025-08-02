import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { GoogleOAuthProvider } from '@react-oauth/google';
import App from './App.jsx';
import './styles/global.css';
import './styles/design-system.css';
import './styles/components.css';
import 'aos/dist/aos.css';
import AOS from 'aos';

// Initialize AOS with enhanced settings
AOS.init({
  duration: 800,
  easing: 'ease-in-out-cubic',
  once: true,
  mirror: false,
  offset: 100,
  delay: 0
});

// Initialize page transitions and animations
if (typeof window !== 'undefined') {
  import('./utils/barba').then(() => {
    console.log('✨ Page transitions initialized');
  }).catch(err => {
    console.log('⚠️ Barba.js not available:', err.message);
  });
}

// Add loading indicator and enhanced styles
const enhancedStyles = `
  /* Page Loader */
  .page-loader {
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(12px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    transition: opacity 0.3s ease;
  }
  
  .loader-content {
    text-align: center;
    animation: fadeInUp 0.6s ease-out;
  }
  
  .loader-spinner {
    width: 48px;
    height: 48px;
    border: 3px solid var(--neutral-200, #e1e5e9);
    border-top: 3px solid var(--primary-500, #0dc2e1);
    border-radius: 50%;
    animation: spin 1s linear infinite;
    margin: 0 auto 20px;
  }
  
  .loader-content p {
    color: var(--neutral-600, #68737d);
    font-size: 16px;
    font-weight: 500;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  }
  
  /* Enhanced Animations */
  @keyframes spin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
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
  
  /* Smooth page transitions */
  .page-transition-enter {
    opacity: 0;
    transform: translateY(20px);
  }
  
  .page-transition-enter-active {
    opacity: 1;
    transform: translateY(0);
    transition: opacity 0.5s ease, transform 0.5s ease;
  }
  
  .page-transition-exit {
    opacity: 1;
    transform: translateY(0);
  }
  
  .page-transition-exit-active {
    opacity: 0;
    transform: translateY(-20px);
    transition: opacity 0.3s ease, transform 0.3s ease;
  }
  
  /* Scrollbar Enhancement */
  ::-webkit-scrollbar {
    width: 8px;
    height: 8px;
  }
  
  ::-webkit-scrollbar-track {
    background: var(--neutral-100, #f4f6f8);
  }
  
  ::-webkit-scrollbar-thumb {
    background: var(--neutral-300, #d0d7dd);
    border-radius: 4px;
  }
  
  ::-webkit-scrollbar-thumb:hover {
    background: var(--neutral-400, #9ca3af);
  }
  
  /* Focus Enhancement */
  :focus-visible {
    outline: 2px solid var(--primary-500, #0dc2e1);
    outline-offset: 2px;
    border-radius: 4px;
  }
`;

// Inject enhanced styles
const styleSheet = document.createElement('style');
styleSheet.textContent = enhancedStyles;
document.head.appendChild(styleSheet);

// Add Inter font if not already loaded
if (!document.querySelector('link[href*="Inter"]')) {
  const fontLink = document.createElement('link');
  fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap';
  fontLink.rel = 'stylesheet';
  document.head.appendChild(fontLink);
}

// Performance optimization
if ('requestIdleCallback' in window) {
  requestIdleCallback(() => {
    // Preload critical resources
    const preloadLinks = [
      '/images/hero-bg.jpg',
      '/images/dashboard-preview.png'
    ];
    
    preloadLinks.forEach(url => {
      const link = document.createElement('link');
      link.rel = 'preload';
      link.as = 'image';
      link.href = url;
      document.head.appendChild(link);
    });
  });
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID || "fallback-client-id"}>
      <App />
    </GoogleOAuthProvider>
  </StrictMode>
);
