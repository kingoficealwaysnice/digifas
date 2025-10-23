import { useState, useEffect } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useSpring, animated } from 'react-spring'
import './App.css'
import ActivityDesignHub from './components/ActivityDesignHub'
import StudentPortfolio from './components/StudentPortfolio'
import RubricAssessment from './components/RubricAssessment'
import PeerSelfAssessment from './components/PeerSelfAssessment'
import FeedbackSystem from './components/FeedbackSystem'
import AnalyticsDashboard from './components/AnalyticsDashboard'
import Gamification from './components/Gamification'
import WaterQualityDemo from './pages/WaterQualityDemo'

function App() {
  const [currentView, setCurrentView] = useState('dashboard')
  const { scrollY } = useScroll();
  const backgroundColor = useTransform(scrollY, [0, 500], ["#0a0a14", "#121220"]);
  
  // Spring animation for floating elements
  const floatingAnimation = useSpring({
    loop: true,
    from: { y: 0 },
    to: [{ y: -15 }, { y: 0 }, { y: 15 }, { y: 0 }],
    config: { 
      tension: 200, 
      friction: 25,
      frequency: 0.1
    }
  });

  // Prevent unwanted scrolling behavior
  useEffect(() => {
    // Save scroll position when component unmounts
    const saveScrollPosition = () => {
      sessionStorage.setItem('scrollPosition', window.scrollY);
    };
    
    // Restore scroll position on component mount
    const savedPosition = sessionStorage.getItem('scrollPosition');
    if (savedPosition) {
      window.scrollTo(0, parseInt(savedPosition));
    }
    
    // Add event listeners
    window.addEventListener('beforeunload', saveScrollPosition);
    
    // Prevent scroll jumping
    const handleScroll = () => {
      // Throttle scroll events to prevent excessive updates
      if (window.scrollY < 0) {
        window.scrollTo(0, 0);
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      window.removeEventListener('beforeunload', saveScrollPosition);
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'activity-design':
        return <ActivityDesignHub onBack={() => setCurrentView('dashboard')} />
      case 'portfolio':
        return <StudentPortfolio onBack={() => setCurrentView('dashboard')} />
      case 'rubric':
        return <RubricAssessment onBack={() => setCurrentView('dashboard')} />
      case 'assessment':
        return <PeerSelfAssessment onBack={() => setCurrentView('dashboard')} />
      case 'feedback':
        return <FeedbackSystem onBack={() => setCurrentView('dashboard')} />
      case 'analytics':
        return <AnalyticsDashboard onBack={() => setCurrentView('dashboard')} />
      case 'gamification':
        return <Gamification onBack={() => setCurrentView('dashboard')} />
      case 'demo':
        return <WaterQualityDemo onBack={() => setCurrentView('dashboard')} />
      default:
        return (
          <div className="dashboard">
            <motion.div 
              className="hero-section"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            >
              <motion.h1 
                className="main-title"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ 
                  duration: 0.6,
                  delay: 0.1,
                  type: "spring",
                  stiffness: 150,
                  damping: 20
                }}
              >
                DigiFAS
              </motion.h1>
              <motion.p 
                className="subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 0.6, ease: "easeOut" }}
              >
                Digital Formative Assessment System
              </motion.p>
              <motion.p 
                className="made-by"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, duration: 0.6, ease: "easeOut" }}
              >
                Made by - Bhavya Gupta
              </motion.p>
              <motion.p 
                className="description"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6, ease: "easeOut" }}
              >
                Aligned with NEP-2020 for 360° Assessment of Activity-Based Learning
              </motion.p>
            </motion.div>
            
            <motion.div 
              className="features-grid"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.6, ease: "easeOut" }}
            >
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('activity-design')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">📝</div>
                </animated.div>
                <h3>Activity Design Hub</h3>
                <p>Create and manage learning activities</p>
              </motion.div>
              
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('portfolio')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.0, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">📁</div>
                </animated.div>
                <h3>Student Portfolios</h3>
                <p>Upload and showcase learning evidence</p>
              </motion.div>
              
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('rubric')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">📊</div>
                </animated.div>
                <h3>Rubric-Based Assessment</h3>
                <p>Evaluate based on NEP-2020 competencies</p>
              </motion.div>
              
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('assessment')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">👥</div>
                </animated.div>
                <h3>Peer & Self-Assessment</h3>
                <p>Collaborative evaluation tools</p>
              </motion.div>
              
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('feedback')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">💬</div>
                </animated.div>
                <h3>Real-Time Feedback</h3>
                <p>Instant teacher feedback</p>
              </motion.div>
              
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('analytics')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">📈</div>
                </animated.div>
                <h3>Progress Analytics</h3>
                <p>AI-generated insights and reports</p>
              </motion.div>
              
              <motion.div 
                className="feature-card"
                whileHover={{ 
                  scale: 1.03,
                  boxShadow: "0 25px 50px rgba(126, 103, 255, 0.4)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setCurrentView('gamification')}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5, duration: 0.4 }}
              >
                <animated.div style={floatingAnimation}>
                  <div className="feature-icon">🏆</div>
                </animated.div>
                <h3>Gamification</h3>
                <p>Badges and rewards for motivation</p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              className="demo-section"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.6, duration: 0.6, ease: "easeOut" }}
            >
              <h2>Demonstration Activity: Water Quality Testing</h2>
              <p>Explore how DigiFAS works with a sample activity on water quality testing in local areas.</p>
              <motion.button 
                className="demo-button"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 0 35px rgba(255, 110, 199, 0.8)",
                  transition: { duration: 0.2 }
                }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setCurrentView('demo')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.8, duration: 0.4 }}
              >
                Start Demo
              </motion.button>
            </motion.div>
          </div>
        )
    }
  }

  return (
    <motion.div 
      className="app"
      style={{ backgroundColor }}
    >
      <motion.nav 
        className="navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <motion.div 
          className="nav-brand"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          DigiFAS
        </motion.div>
        <ul className="nav-links">
          <motion.li 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('dashboard')}
          >
            Home
          </motion.li>
          <motion.li 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('activity-design')}
          >
            Activities
          </motion.li>
          <motion.li 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('portfolio')}
          >
            Portfolios
          </motion.li>
          <motion.li 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('rubric')}
          >
            Assessment
          </motion.li>
          <motion.li 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCurrentView('analytics')}
          >
            Analytics
          </motion.li>
        </ul>
      </motion.nav>
      
      <main className="main-content">
        {renderCurrentView()}
      </main>
    </motion.div>
  )
}

export default App