import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from 'react-spring';

const FeedbackSystem = ({ onBack }) => {
  const [feedbacks, setFeedbacks] = useState([
    {
      id: 1,
      from: "Ms. Sharma (Science Teacher)",
      to: "Rahul Sharma",
      activityTitle: "Water Quality Testing in Local Areas",
      date: "2023-05-22",
      type: "text",
      content: "Excellent work on your water quality testing project! Your poster design was creative and informative. For improvement, try to include more quantitative data in your analysis.",
      read: true
    },
    {
      id: 2,
      from: "Ms. Sharma (Science Teacher)",
      to: "Priya Patel",
      activityTitle: "Water Quality Testing in Local Areas",
      date: "2023-05-22",
      type: "audio",
      content: "Audio feedback on your presentation",
      read: false
    }
  ]);
  
  const [showFeedbackForm, setShowFeedbackForm] = useState(false);
  const [feedbackData, setFeedbackData] = useState({
    from: '',
    to: '',
    activityId: '',
    type: 'text',
    content: '',
    mediaUrl: ''
  });

  // Spring animation for form elements
  const formAnimation = useSpring({
    opacity: showFeedbackForm ? 1 : 0,
    transform: showFeedbackForm ? 'translateY(0px)' : 'translateY(20px)',
    config: { 
      tension: 300, 
      friction: 25,
      frequency: 0.1
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFeedbackData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleFileChange = (e) => {
    // In a real app, this would handle file uploads
    const file = e.target.files[0];
    if (file) {
      console.log("File selected:", file.name);
      // For demo purposes, we'll just store the file name
      setFeedbackData(prev => ({
        ...prev,
        mediaUrl: URL.createObjectURL(file)
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newFeedback = {
      id: feedbacks.length + 1,
      ...feedbackData,
      date: new Date().toISOString().split('T')[0],
      read: false
    };
    setFeedbacks(prev => [newFeedback, ...prev]); // Add to the beginning of the list
    setFeedbackData({
      from: '',
      to: '',
      activityId: '',
      type: 'text',
      content: '',
      mediaUrl: ''
    });
    setShowFeedbackForm(false);
  };

  const markAsRead = (id) => {
    setFeedbacks(prev => 
      prev.map(feedback => 
        feedback.id === id ? {...feedback, read: true} : feedback
      )
    );
  };

  return (
    <div className="feedback-system">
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
        <h1>Real-Time Feedback</h1>
        <p>Instant text, audio, and video feedback from teachers</p>
        <p className="feature-description">Teachers provide instant text/audio/video comments.</p>
      </motion.div>
      
      <div className="actions-bar">
        <motion.button 
          className="submit-btn"
          onClick={() => setShowFeedbackForm(true)}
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
          + Send Feedback
        </motion.button>
      </div>
      
      <AnimatePresence>
        {showFeedbackForm ? (
          <animated.div
            style={formAnimation}
            className="feedback-form"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.2 }}
            >
              Send Feedback
            </motion.h2>
            <form onSubmit={handleSubmit}>
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.2 }}
              >
                <label htmlFor="from">From (Your Name)</label>
                <input
                  type="text"
                  id="from"
                  name="from"
                  value={feedbackData.from}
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
                <label htmlFor="to">To (Student Name)</label>
                <input
                  type="text"
                  id="to"
                  name="to"
                  value={feedbackData.to}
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
                <label htmlFor="activityId">Activity</label>
                <select
                  id="activityId"
                  name="activityId"
                  value={feedbackData.activityId}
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
                transition={{ delay: 0.25, duration: 0.2 }}
              >
                <label htmlFor="type">Feedback Type</label>
                <select
                  id="type"
                  name="type"
                  value={feedbackData.type}
                  onChange={handleInputChange}
                >
                  <option value="text">Text</option>
                  <option value="audio">Audio</option>
                  <option value="video">Video</option>
                </select>
              </motion.div>
              
              {feedbackData.type === 'text' ? (
                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.2 }}
                >
                  <label htmlFor="content">Feedback Message</label>
                  <textarea
                    id="content"
                    name="content"
                    rows="6"
                    value={feedbackData.content}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </motion.div>
              ) : (
                <motion.div 
                  className="form-group"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3, duration: 0.2 }}
                >
                  <label htmlFor="mediaFile">Upload {feedbackData.type} File</label>
                  <input
                    type="file"
                    id="mediaFile"
                    name="mediaFile"
                    onChange={handleFileChange}
                    accept={feedbackData.type === 'audio' ? 'audio/*' : 'video/*'}
                    required
                  />
                  <p className="file-hint">Note: In a full implementation, this would record/upload {feedbackData.type} feedback</p>
                </motion.div>
              )}
              
              <motion.div 
                className="form-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35, duration: 0.2 }}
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
                  Send Feedback
                </motion.button>
                <motion.button 
                  type="button" 
                  className="back-btn"
                  onClick={() => setShowFeedbackForm(false)}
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
            className="feedbacks-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <h2>Feedback Inbox</h2>
            
            {feedbacks.length === 0 ? (
              <p>No feedback received yet.</p>
            ) : (
              <div className="feedbacks-container">
                {feedbacks.map((feedback, index) => (
                  <motion.div 
                    key={feedback.id} 
                    className={`feedback-card ${feedback.read ? '' : 'unread'}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 * index, duration: 0.2 }}
                    whileHover={{ 
                      y: -5,
                      boxShadow: "0 15px 30px rgba(0, 0, 0, 0.4), 0 0 20px rgba(126, 103, 255, 0.3)",
                      transition: { duration: 0.2 }
                    }}
                    onClick={() => !feedback.read && markAsRead(feedback.id)}
                  >
                    <motion.div 
                      className="feedback-header"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index + 0.05, duration: 0.2 }}
                    >
                      <h3>From: {feedback.from}</h3>
                      <span className="feedback-date">{feedback.date}</span>
                    </motion.div>
                    <motion.div 
                      className="feedback-details"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * index + 0.1, duration: 0.2 }}
                    >
                      <p><strong>To:</strong> {feedback.to}</p>
                      <p><strong>Activity:</strong> {feedback.activityTitle}</p>
                      <p><strong>Type:</strong> {feedback.type.charAt(0).toUpperCase() + feedback.type.slice(1)}</p>
                    </motion.div>
                    
                    <motion.div 
                      className="feedback-content"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.05 * index + 0.15, duration: 0.2 }}
                    >
                      {feedback.type === 'text' ? (
                        <p>{feedback.content}</p>
                      ) : (
                        <div className="media-feedback">
                          <p>{feedback.content}</p>
                          <motion.button 
                            className="play-btn"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                          >
                            ▶ Play {feedback.type}
                          </motion.button>
                          {feedback.mediaUrl && (
                            <div className="media-preview">
                              {feedback.type === 'audio' && (
                                <audio src={feedback.mediaUrl} controls />
                              )}
                              {feedback.type === 'video' && (
                                <video src={feedback.mediaUrl} controls />
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </motion.div>
                    
                    {!feedback.read && (
                      <motion.div 
                        className="unread-indicator"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.05 * index + 0.2, duration: 0.2 }}
                      >
                        NEW
                      </motion.div>
                    )}
                  </motion.div>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FeedbackSystem;