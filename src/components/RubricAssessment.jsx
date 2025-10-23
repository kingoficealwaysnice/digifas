import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from 'react-spring';

const RubricAssessment = ({ onBack }) => {
  const [assessments, setAssessments] = useState([
    {
      id: 1,
      studentName: "Rahul Sharma",
      activityTitle: "Water Quality Testing in Local Areas",
      evaluator: "Teacher",
      date: "2023-05-22",
      scores: {
        creativity: 4,
        collaboration: 3,
        criticalThinking: 5,
        communication: 4,
        conceptualUnderstanding: 5
      },
      overallComments: "Excellent work on the poster design and clear explanation of the process. Could improve on collaboration aspect."
    }
  ]);
  
  const [showAssessmentForm, setShowAssessmentForm] = useState(false);
  const [assessmentData, setAssessmentData] = useState({
    studentName: '',
    activityId: '',
    evaluator: 'teacher',
    creativity: 3,
    collaboration: 3,
    criticalThinking: 3,
    communication: 3,
    conceptualUnderstanding: 3,
    overallComments: ''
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
      studentName: '',
      activityId: '',
      evaluator: 'teacher',
      creativity: 3,
      collaboration: 3,
      criticalThinking: 3,
      communication: 3,
      conceptualUnderstanding: 3,
      overallComments: ''
    });
    setShowAssessmentForm(false);
  };

  const calculateAverage = (scores) => {
    const total = Object.values(scores).reduce((sum, score) => sum + score, 0);
    return (total / Object.keys(scores).length).toFixed(1);
  };

  return (
    <div className="rubric-assessment">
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
        <h1>Rubric-Based Assessment</h1>
        <p>Evaluate student performance based on NEP-2020 competencies</p>
        <div className="feature-description">
          <p>Rubrics aligned with NEP competencies:</p>
          <ul>
            <li>Creativity</li>
            <li>Collaboration</li>
            <li>Critical Thinking</li>
            <li>Communication</li>
            <li>Conceptual Understanding</li>
          </ul>
        </div>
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
            className="rubric-form"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.2 }}
            >
              New Rubric Assessment
            </motion.h2>
            <form onSubmit={handleSubmit}>
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.2 }}
              >
                <label htmlFor="studentName">Student Name</label>
                <input
                  type="text"
                  id="studentName"
                  name="studentName"
                  value={assessmentData.studentName}
                  onChange={handleInputChange}
                  required
                />
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.15, duration: 0.2 }}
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
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.2 }}
              >
                <label htmlFor="evaluator">Evaluator</label>
                <select
                  id="evaluator"
                  name="evaluator"
                  value={assessmentData.evaluator}
                  onChange={handleInputChange}
                >
                  <option value="teacher">Teacher</option>
                  <option value="peer">Peer</option>
                  <option value="self">Self</option>
                </select>
              </motion.div>
              
              <motion.h3
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              >
                Assessment Criteria
              </motion.h3>
              <motion.table 
                className="rubric-table"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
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
                      transition={{ delay: 0.35 + (index * 0.05), duration: 0.2 }}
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
                transition={{ delay: 0.6, duration: 0.2 }}
              >
                <label htmlFor="overallComments">Overall Comments</label>
                <textarea
                  id="overallComments"
                  name="overallComments"
                  rows="4"
                  value={assessmentData.overallComments}
                  onChange={handleInputChange}
                ></textarea>
              </motion.div>
              
              <motion.div 
                className="form-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.65, duration: 0.2 }}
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
            <h2>Completed Assessments</h2>
            <div className="assessments-container">
              {assessments.map((assessment, index) => (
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
                    {assessment.studentName} - {assessment.activityTitle}
                  </motion.h3>
                  <motion.div 
                    className="assessment-meta"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.1, duration: 0.2 }}
                  >
                    <span><strong>Evaluator:</strong> {assessment.evaluator}</span>
                    <span><strong>Date:</strong> {assessment.date}</span>
                    <span><strong>Average Score:</strong> {calculateAverage(assessment.scores)}/5</span>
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
                    <strong>Overall Comments:</strong>
                    <p>{assessment.overallComments}</p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default RubricAssessment;