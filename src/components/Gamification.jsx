import { useState } from 'react';
import { motion } from 'framer-motion';

const Gamification = ({ onBack }) => {
  const [badges, setBadges] = useState([
    {
      id: 1,
      name: "Creative Thinker",
      description: "Awarded for exceptional creativity in project work",
      icon: "🎨",
      earned: true,
      dateEarned: "2023-04-15"
    },
    {
      id: 2,
      name: "Best Collaborator",
      description: "Recognized for outstanding collaboration with peers",
      icon: "🤝",
      earned: true,
      dateEarned: "2023-04-22"
    },
    {
      id: 3,
      name: "Critical Thinker",
      description: "Given for demonstrating excellent critical thinking",
      icon: "🧩",
      earned: true,
      dateEarned: "2023-05-05"
    },
    {
      id: 4,
      name: "Effective Communicator",
      description: "Earned for clear and effective communication",
      icon: "📢",
      earned: false,
      dateEarned: null
    },
    {
      id: 5,
      name: "Concept Master",
      description: "Achieved for mastering subject concepts",
      icon: "🧠",
      earned: false,
      dateEarned: null
    },
    {
      id: 6,
      name: "Innovation Champion",
      description: "Awarded for introducing innovative solutions",
      icon: "🚀",
      earned: false,
      dateEarned: null
    }
  ]);
  
  const [leaderboard, setLeaderboard] = useState([
    { id: 1, name: "Rahul Sharma", points: 245, rank: 1 },
    { id: 2, name: "Priya Patel", points: 220, rank: 2 },
    { id: 3, name: "Amit Kumar", points: 195, rank: 3 },
    { id: 4, name: "Sneha Reddy", points: 180, rank: 4 },
    { id: 5, name: "Vikram Singh", points: 165, rank: 5 }
  ]);
  
  const [points, setPoints] = useState(245);

  const redeemPoints = (amount) => {
    if (points >= amount) {
      setPoints(prev => prev - amount);
      alert(`Successfully redeemed ${amount} points!`);
    } else {
      alert(`Not enough points. You need ${amount - points} more points.`);
    }
  };

  return (
    <div className="gamification">
      <motion.button 
        className="back-btn" 
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back to Dashboard
      </motion.button>
      
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Gamification & Rewards
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        Badges and points to motivate learning and achievement
      </motion.p>
      
      <div className="analytics-container">
        {/* Points Summary */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2>Your Points</h2>
          <div className="points-summary">
            <div className="points-display">
              <motion.span 
                className="points-number"
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5, duration: 0.5 }}
              >
                {points}
              </motion.span>
              <span className="points-label">Total Points</span>
            </div>
            <div className="points-actions">
              <motion.button 
                className="submit-btn" 
                onClick={() => redeemPoints(50)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Redeem 50 pts
              </motion.button>
              <motion.button 
                className="submit-btn" 
                onClick={() => redeemPoints(100)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Redeem 100 pts
              </motion.button>
            </div>
          </div>
        </motion.div>
        
        {/* Badges Collection */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2>Badge Collection</h2>
          <div className="badge-container">
            {badges.map((badge, index) => (
              <motion.div 
                key={badge.id} 
                className={`badge ${badge.earned ? 'earned' : 'locked'}`}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                whileHover={{ y: -10, transition: { duration: 0.2 } }}
              >
                <div className="badge-icon">{badge.icon}</div>
                <h3>{badge.name}</h3>
                <p>{badge.description}</p>
                {badge.earned ? (
                  <div className="badge-status earned">
                    Earned on {badge.dateEarned}
                  </div>
                ) : (
                  <div className="badge-status locked">
                    Locked
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
        
        {/* Leaderboard */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <h2>Class Leaderboard</h2>
          <div className="leaderboard">
            <div className="leaderboard-list">
              {leaderboard.map((user, index) => (
                <motion.div 
                  key={user.id} 
                  className={`leaderboard-item ${user.name === "Rahul Sharma" ? 'current-user' : ''}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                >
                  <div className="rank">#{user.rank}</div>
                  <div className="user-info">
                    <span className="user-name">{user.name}</span>
                  </div>
                  <div className="user-points">{user.points} pts</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        
        {/* How to Earn Points */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h2>How to Earn Points</h2>
          <div className="points-guide">
            <ul>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7, duration: 0.5 }}
              >
                ✅ Complete an activity: <strong>+20 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
              >
                ✅ Submit quality evidence: <strong>+15 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.5 }}
              >
                ✅ Receive peer assessment: <strong>+10 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.0, duration: 0.5 }}
              >
                ✅ Complete self-assessment: <strong>+10 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.1, duration: 0.5 }}
              >
                ✅ Receive teacher feedback: <strong>+25 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.5 }}
              >
                ✅ Help a classmate: <strong>+5 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.3, duration: 0.5 }}
              >
                ✅ Creative solution: <strong>+30 points</strong>
              </motion.li>
              <motion.li
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.4, duration: 0.5 }}
              >
                ✅ Perfect attendance: <strong>+50 points/month</strong>
              </motion.li>
            </ul>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Gamification;