import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AnalyticsDashboard = ({ onBack }) => {
  // Mock data for demonstration
  const [studentData, setStudentData] = useState({
    name: "Rahul Sharma",
    grade: "Grade 8",
    totalActivities: 12,
    completedActivities: 8,
    peerAssessments: 15,
    selfAssessments: 8
  });
  
  const [competencyData, setCompetencyData] = useState([
    { name: 'Creativity', value: 4.2, color: '#FF6384' },
    { name: 'Collaboration', value: 3.8, color: '#36A2EB' },
    { name: 'Critical Thinking', value: 4.5, color: '#FFCE56' },
    { name: 'Communication', value: 4.0, color: '#4BC0C0' },
    { name: 'Conceptual Understanding', value: 4.3, color: '#9966FF' }
  ]);
  
  // Generate more detailed progress data with random fluctuations
  const generateProgressData = () => {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const currentMonth = new Date().getMonth();
    
    return months.slice(0, currentMonth + 1).map((month, index) => {
      // Add some random fluctuations to make the graph more interesting
      const baseValue = 2.5 + (index * 0.2);
      const creativity = Math.min(5, Math.max(1, baseValue + (Math.random() * 0.8 - 0.4)));
      const collaboration = Math.min(5, Math.max(1, baseValue - 0.3 + (Math.random() * 0.8 - 0.4)));
      const criticalThinking = Math.min(5, Math.max(1, baseValue + 0.2 + (Math.random() * 0.8 - 0.4)));
      const communication = Math.min(5, Math.max(1, baseValue - 0.1 + (Math.random() * 0.8 - 0.4)));
      const conceptualUnderstanding = Math.min(5, Math.max(1, baseValue + 0.1 + (Math.random() * 0.8 - 0.4)));
      
      return {
        month,
        creativity: parseFloat(creativity.toFixed(1)),
        collaboration: parseFloat(collaboration.toFixed(1)),
        criticalThinking: parseFloat(criticalThinking.toFixed(1)),
        communication: parseFloat(communication.toFixed(1)),
        conceptualUnderstanding: parseFloat(conceptualUnderstanding.toFixed(1))
      };
    });
  };
  
  const [progressData, setProgressData] = useState(generateProgressData());
  
  const [suggestions, setSuggestions] = useState([
    "Your creativity scores have shown consistent improvement. Consider exploring more innovative approaches in your projects.",
    "Collaboration scores indicate room for growth. Try taking a leadership role in group activities.",
    "Critical thinking is your strongest competency. Continue to challenge yourself with complex problems."
  ]);

  // In a real implementation, this would be calculated from actual data
  const calculateOverallProgress = () => {
    const totalPossible = studentData.totalActivities * 5; // 5 is max score
    const totalEarned = competencyData.reduce((sum, item) => sum + (item.value * studentData.completedActivities), 0);
    return Math.round((totalEarned / totalPossible) * 100);
  };

  const overallProgress = calculateOverallProgress();

  // Function to refresh the graph with new random data
  const refreshGraph = () => {
    setProgressData(generateProgressData());
  };

  return (
    <div className="analytics-dashboard">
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
        Progress Analytics Dashboard
      </motion.h1>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        AI-generated insights and personalized suggestions
      </motion.p>
      
      <div className="analytics-container">
        {/* Student Overview Card */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <h2>Student Overview</h2>
          <div className="student-overview">
            <h3>{studentData.name}</h3>
            <p><strong>Grade:</strong> {studentData.grade}</p>
            <p><strong>Activities Completed:</strong> {studentData.completedActivities}/{studentData.totalActivities}</p>
            <p><strong>Peer Assessments Given:</strong> {studentData.peerAssessments}</p>
            <p><strong>Self Assessments Completed:</strong> {studentData.selfAssessments}</p>
            <div className="progress-bar">
              <motion.div 
                className="progress-bar-fill" 
                style={{width: `${overallProgress}%`}}
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ delay: 0.5, duration: 1, ease: "easeOut" }}
              ></motion.div>
              <span className="progress-text">{overallProgress}% Overall Progress</span>
            </div>
          </div>
        </motion.div>
        
        {/* Competency Radar Chart */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          <h2>Competency Snapshot</h2>
          <div className="radar-chart">
            <p>This visualization shows your performance across NEP-2020 competencies.</p>
            <div className="competency-bars">
              {competencyData.map((item, index) => (
                <motion.div 
                  key={index} 
                  className="competency-bar"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                >
                  <span className="competency-name">{item.name}</span>
                  <div className="bar-container">
                    <motion.div 
                      className="bar-fill" 
                      style={{ backgroundColor: item.color }}
                      initial={{ width: 0 }}
                      animate={{ width: `${item.value * 20}%` }}
                      transition={{ delay: 0.7 + index * 0.1, duration: 1, ease: "easeOut" }}
                    ></motion.div>
                    <span className="competency-value">{item.value}/5</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        
        {/* Progress Over Time */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h2>Progress Over Time</h2>
            <motion.button 
              className="submit-btn" 
              style={{ padding: '5px 10px', fontSize: '0.9rem' }}
              onClick={refreshGraph}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Refresh Data
            </motion.button>
          </div>
          <div className="progress-chart">
            <p>Your competency growth over time:</p>
            <div className="line-chart">
              {progressData.map((data, index) => (
                <motion.div 
                  key={index} 
                  className="chart-point"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 + index * 0.1, duration: 0.5 }}
                >
                  <div className="point-label">{data.month}</div>
                  <div className="point-values">
                    <motion.div 
                      className="value-indicator creativity" 
                      style={{height: `${data.creativity * 15}px`}}
                      initial={{ height: 0 }}
                      animate={{ height: `${data.creativity * 15}px` }}
                      transition={{ delay: 0.8 + index * 0.1, duration: 0.8 }}
                    ></motion.div>
                    <motion.div 
                      className="value-indicator collaboration" 
                      style={{height: `${data.collaboration * 15}px`}}
                      initial={{ height: 0 }}
                      animate={{ height: `${data.collaboration * 15}px` }}
                      transition={{ delay: 0.9 + index * 0.1, duration: 0.8 }}
                    ></motion.div>
                    <motion.div 
                      className="value-indicator critical-thinking" 
                      style={{height: `${data.criticalThinking * 15}px`}}
                      initial={{ height: 0 }}
                      animate={{ height: `${data.criticalThinking * 15}px` }}
                      transition={{ delay: 1.0 + index * 0.1, duration: 0.8 }}
                    ></motion.div>
                    <motion.div 
                      className="value-indicator communication" 
                      style={{height: `${data.communication * 15}px`}}
                      initial={{ height: 0 }}
                      animate={{ height: `${data.communication * 15}px` }}
                      transition={{ delay: 1.1 + index * 0.1, duration: 0.8 }}
                    ></motion.div>
                    <motion.div 
                      className="value-indicator conceptual-understanding" 
                      style={{height: `${data.conceptualUnderstanding * 15}px`}}
                      initial={{ height: 0 }}
                      animate={{ height: `${data.conceptualUnderstanding * 15}px` }}
                      transition={{ delay: 1.2 + index * 0.1, duration: 0.8 }}
                    ></motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
            <div className="chart-legend">
              <span className="legend-item"><span className="color-box creativity"></span> Creativity</span>
              <span className="legend-item"><span className="color-box collaboration"></span> Collaboration</span>
              <span className="legend-item"><span className="color-box critical-thinking"></span> Critical Thinking</span>
              <span className="legend-item"><span className="color-box communication"></span> Communication</span>
              <span className="legend-item"><span className="color-box conceptual-understanding"></span> Conceptual Understanding</span>
            </div>
          </div>
        </motion.div>
        
        {/* Personalized Suggestions */}
        <motion.div 
          className="chart-container"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <h2>Personalized Suggestions</h2>
          <div className="suggestions-container">
            <p>AI-generated recommendations to enhance your learning:</p>
            <ul>
              {suggestions.map((suggestion, index) => (
                <motion.li 
                  key={index} 
                  className="suggestion-item"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.2, duration: 0.5 }}
                >
                  <span className="suggestion-icon">💡</span>
                  {suggestion}
                </motion.li>
              ))}
            </ul>
            <motion.button 
              className="submit-btn" 
              style={{marginTop: '15px'}}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Generate More Suggestions
            </motion.button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;