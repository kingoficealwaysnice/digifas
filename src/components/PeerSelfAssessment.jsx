import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from 'react-spring';

const PeerSelfAssessment = ({ onBack }) => {
  const [assessments, setAssessments] = useState([
    {
      id: 1,
      evaluator: "Priya Patel",
      evaluatee: "Rahul Sharma",
      activityTitle: "Water Quality Testing in Local Areas",
      type: "peer",
      date: "2023-05-21",
      scores: {
        creativity: 4,
        collaboration: 5,
        criticalThinking: 4,
        communication: 5,
        conceptualUnderstanding: 4
      },
      comments: "Great presentation skills and creative poster design. Worked well in group activities."
    },
    {
      id: 2,
      evaluator: "Rahul Sharma",
      evaluatee: "Rahul Sharma",
      activityTitle: "Water Quality Testing in Local Areas",
      type: "self",
      date: "2023-05-20",
      scores: {
        creativity: 5,
        collaboration: 4,
        criticalThinking: 5,
        communication: 4,
        conceptualUnderstanding: 5
      },
      comments: "I feel I understood the concepts well and contributed creatively to the project."
    }
  ]);
  
  const [showAssessmentForm, setShowAssessmentForm] = useState(false);
  const [assessmentData, setAssessmentData] = useState({
    evaluator: '',
    evaluatee: '',
    activityId: '',
    type: 'peer',
    creativity: 3,
    collaboration: 3,
    criticalThinking: 3,
    communication: 3,
    conceptualUnderstanding: 3,
    comments: ''
  });

  // Spring animation for form elements
  const formAnimation = useSpring({
    opacity: showAssessmentForm ? 1 : 0,
    transform: showAssessmentForm ? 'translateY(0px)' : 'translateY(20px)',
    config: { 
      tension: 300, 
      friction: 25,
      frequency: 0.1
    }
  });

  const rubricCriteria = [
    { 
      id: 'creativity', 
      name: 'Creativity', 
      description: 'Originality and imaginative approach in solving problems' 
    },
    { 
      id: 'collaboration', 
      name: 'Collaboration', 
      description: 'Ability to work effectively with peers' 
    },
    { 
      id: 'criticalThinking', 
      name: 'Critical Thinking', 
      description: 'Analyzing, evaluating, and synthesizing information' 
    },
    { 
      id: 'communication', 
      name: 'Communication', 
      description: 'Expressing ideas clearly in various formats' 
    },
    { 
      id: 'conceptualUnderstanding', 
      name: 'Conceptual Understanding', 
      description: 'Grasp of fundamental concepts and principles' 
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setAssessmentData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleScoreChange = (criteriaId, score) => {
    setAssessmentData(prev => ({
      ...prev,
      [criteriaId]: parseInt(score)
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newAssessment = {
      id: assessments.length + 1,
      ...assessmentData,
      date: new Date().toISOString().split('T')[0],
      scores: {
        creativity: assessmentData.creativity,
        collaboration: assessmentData.collaboration,
        criticalThinking: assessmentData.criticalThinking,
        communication: assessmentData.communication,
        conceptualUnderstanding: assessmentData.conceptualUnderstanding
      }
    };
    setAssessments(prev => [...prev, newAssessment]);
    setAssessmentData({
      evaluator: '',
      evaluatee: '',
      activityId: '',
      type: 'peer',
      creativity: 3,
      collaboration: 3,
      criticalThinking: 3,
      communication: 3,
      conceptualUnderstanding: 3,
      comments: ''
    });
    setShowAssessmentForm(false);
  };

  return (
    <div className="peer-self-assessment">
      <motion.button 
        className="back-btn"
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.2 }}
      >
        ← Back to Dashboard
      </motion.button>
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
      >
        <h1>Peer & Self-Assessment</h1>
        <p>Collaborative evaluation tools for 360° feedback</p>
        <p className="feature-description">Students rate each other's work (peer review) and reflect on their own performance.</p>
      </motion.div>
      
      <div className="actions-bar">
        <motion.button 
          className="submit-btn"
          onClick={() => setShowAssessmentForm(true)}
          whileHover={{ 
            scale: 1.05,
            boxShadow: "0 0 30px rgba(126, 103, 255, 0.8)",
            transition: { duration: 0.2 }
          }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.2 }}
        >
          + New Assessment
        </motion.button>
      </div>
      
      <AnimatePresence>
        {showAssessmentForm ? (
          <animated.div
            style={formAnimation}
            className="assessment-form"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.2 }}
            >
              New Peer/Self Assessment
            </motion.h2>
            <form onSubmit={handleSubmit}>
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.2 }}
              >
                <label htmlFor="type">Assessment Type</label>
                <select
                  id="type"
                  name="type"
                  value={assessmentData.type}
                  onChange={handleInputChange}
                >
                  <option value="peer">Peer Assessment</option>
                  <option value="self">Self Assessment</option>
                </select>
              </motion.div>
              
              {assessmentData.type === 'peer' ? (
                <>
                  <motion.div 
                    className="form-group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15, duration: 0.2 }}
                  >
                    <label htmlFor="evaluator">Your Name (Evaluator)</label>
                    <input
                      type="text"
                      id="evaluator"
                      name="evaluator"
                      value={assessmentData.evaluator}
                      onChange={handleInputChange}
                      required
                    />
                  </motion.div>
                  
                  <motion.div 
                    className="form-group"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2, duration: 0.2 }}
                  >
                    <label htmlFor="evaluatee">Classmate Name (Evaluatee)</label>
                    <input
                      type="text"
                      id="evaluatee"
                      name="evaluatee"
                      value={assessmentData.evaluatee}
                      onChange={handleInputChange}
                      required
                    />
                  </motion.div>
                </>
              ) : (
                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.15, duration: 0.2 }}
                >
                  <label htmlFor="evaluator">Your Name</label>
                  <input
                    type="text"
                    id="evaluator"
                    name="evaluator"
                    value={assessmentData.evaluator}
                    onChange={(e) => {
                      handleInputChange(e);
                      setAssessmentData(prev => ({
                        ...prev,
                        evaluatee: e.target.value
                      }));
                    }}
                    required
                  />
                </motion.div>
              )}
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              >
                <label htmlFor="activityId">Activity</label>
                <select
                  id="activityId"
                  name="activityId"
                  value={assessmentData.activityId}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select an activity</option>
                  <option value="1">Water Quality Testing in Local Areas</option>
                  <option value="2">Plant Growth Experiment</option>
                  <option value="3">Local History Documentation</option>
                </select>
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
              >
                Assessment Criteria
              </motion.h3>
              <motion.table 
                className="rubric-table"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.2 }}
              >
                <thead>
                  <tr>
                    <th>Competency</th>
                    <th>Description</th>
                    <th>Rating (1-5)</th>
                  </tr>
                </thead>
                <tbody>
                  {rubricCriteria.map((criteria, index) => (
                    <motion.tr 
                      key={criteria.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.4 + (index * 0.05), duration: 0.2 }}
                    >
                      <td>{criteria.name}</td>
                      <td>{criteria.description}</td>
                      <td>
                        <select
                          value={assessmentData[criteria.id]}
                          onChange={(e) => handleScoreChange(criteria.id, e.target.value)}
                        >
                          {[1, 2, 3, 4, 5].map(num => (
                            <option key={num} value={num}>{num}</option>
                          ))}
                        </select>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </motion.table>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.65, duration: 0.2 }}
              >
                <label htmlFor="comments">Additional Comments</label>
                <textarea
                  id="comments"
                  name="comments"
                  rows="4"
                  value={assessmentData.comments}
                  onChange={handleInputChange}
                ></textarea>
              </motion.div>
              
              <motion.div 
                className="form-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.2 }}
              >
                <motion.button 
                  type="submit" 
                  className="submit-btn"
                  whileHover={{ 
                    scale: 1.05,
                    boxShadow: "0 0 30px rgba(126, 103, 255, 0.8)",
                    transition: { duration: 0.2 }
                  }}
                  whileTap={{ scale: 0.95 }}
                >
                  Submit Assessment
                </motion.button>
                <motion.button 
                  type="button" 
                  className="back-btn"
                  onClick={() => setShowAssessmentForm(false)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  style={{marginLeft: '10px'}}
                >
                  Cancel
                </motion.button>
              </motion.div>
            </form>
          </animated.div>
        ) : (
          <motion.div
            className="assessments-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <h2>Recent Assessments</h2>
            
            <div className="filter-tabs">
              <motion.button 
                className={assessmentData.type === '' ? 'active' : ''}
                onClick={() => setAssessmentData(prev => ({...prev, type: ''}))}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                All
              </motion.button>
              <motion.button 
                className={assessmentData.type === 'peer' ? 'active' : ''}
                onClick={() => setAssessmentData(prev => ({...prev, type: 'peer'}))}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Peer Assessments
              </motion.button>
              <motion.button 
                className={assessmentData.type === 'self' ? 'active' : ''}
                onClick={() => setAssessmentData(prev => ({...prev, type: 'self'}))}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Self Assessments
              </motion.button>
            </div>
            
            <div className="assessments-container">
              {assessments
                .filter(assessment => assessmentData.type === '' || assessment.type === assessmentData.type)
                .map((assessment, index) => (
                  <motion.div 
                    key={assessment.id} 
                    className="assessment-card"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.2 }}
                    whileHover={{ 
                      y: -10,
                      boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(126, 103, 255, 0.4)",
                      transition: { duration: 0.2 }
                    }}
                  >
                    <motion.h3
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index + 0.05, duration: 0.2 }}
                    >
                      {assessment.type === 'peer' 
                        ? `${assessment.evaluator} assessed ${assessment.evaluatee}` 
                        : `${assessment.evaluator}'s self-assessment`}
                    </motion.h3>
                    <motion.div 
                      className="assessment-meta"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index + 0.1, duration: 0.2 }}
                    >
                      <span><strong>Activity:</strong> {assessment.activityTitle}</span>
                      <span><strong>Date:</strong> {assessment.date}</span>
                      <span><strong>Type:</strong> {assessment.type === 'peer' ? 'Peer' : 'Self'}</span>
                    </motion.div>
                    
                    <motion.table 
                      className="rubric-table"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * index + 0.15, duration: 0.2 }}
                    >
                      <thead>
                        <tr>
                          <th>Competency</th>
                          <th>Score</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rubricCriteria.map((criteria, criteriaIndex) => (
                          <motion.tr 
                            key={criteria.id}
                            initial={{ opacity: 0, x: -5 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.05 * index + 0.2 + (criteriaIndex * 0.03), duration: 0.2 }}
                          >
                            <td>{criteria.name}</td>
                            <td>{assessment.scores[criteria.id]}/5</td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </motion.table>
                    
                    <motion.div 
                      className="comments-section"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * index + 0.35, duration: 0.2 }}
                    >
                      <strong>Comments:</strong>
                      <p>{assessment.comments}</p>
                    </motion.div>
                  </motion.div>
                ))
              }
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default PeerSelfAssessment;