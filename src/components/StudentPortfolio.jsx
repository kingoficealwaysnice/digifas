import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from 'react-spring';

const StudentPortfolio = ({ onBack }) => {
  const [portfolios, setPortfolios] = useState([
    {
      id: 1,
      studentName: "Rahul Sharma",
      activityTitle: "Water Quality Testing in Local Areas",
      submissionDate: "2023-05-20",
      mediaType: "image",
      mediaUrl: "#",
      description: "Tested water samples from 3 different sources around school. Found varying pH levels and created a poster on water conservation."
    },
    {
      id: 2,
      studentName: "Priya Patel",
      activityTitle: "Water Quality Testing in Local Areas",
      submissionDate: "2023-05-21",
      mediaType: "video",
      mediaUrl: "#",
      description: "Conducted experiments on water samples from home and nearby pond. Video shows the process and results."
    }
  ]);
  
  const [showUploadForm, setShowUploadForm] = useState(false);
  const [uploadData, setUploadData] = useState({
    studentName: '',
    activityId: '',
    description: '',
    mediaType: 'image',
    mediaUrl: ''
  });

  // Spring animation for form elements
  const formAnimation = useSpring({
    opacity: showUploadForm ? 1 : 0,
    transform: showUploadForm ? 'translateY(0px)' : 'translateY(20px)',
    config: { 
      tension: 300, 
      friction: 25,
      frequency: 0.1
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setUploadData(prev => ({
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
      setUploadData(prev => ({
        ...prev,
        mediaUrl: URL.createObjectURL(file)
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newPortfolio = {
      id: portfolios.length + 1,
      ...uploadData,
      submissionDate: new Date().toISOString().split('T')[0],
      mediaUrl: uploadData.mediaUrl || "#"
    };
    setPortfolios(prev => [...prev, newPortfolio]);
    setUploadData({
      studentName: '',
      activityId: '',
      description: '',
      mediaType: 'image',
      mediaUrl: ''
    });
    setShowUploadForm(false);
  };

  return (
    <div className="student-portfolio">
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
        <h1>Student Portfolio</h1>
        <p>Upload and showcase learning evidence</p>
        <p className="feature-description">Each student uploads evidence of learning (video of experiment, digital poster, PPT, or reflection journal).</p>
      </motion.div>
      
      <div className="actions-bar">
        <motion.button 
          className="submit-btn"
          onClick={() => setShowUploadForm(true)}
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
          + Upload Evidence
        </motion.button>
      </div>
      
      <AnimatePresence>
        {showUploadForm ? (
          <animated.div
            style={formAnimation}
            className="portfolio-upload"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.2 }}
            >
              Upload Learning Evidence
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
                  value={uploadData.studentName}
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
                  value={uploadData.activityId}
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
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows="4"
                  value={uploadData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              >
                <label htmlFor="mediaType">Evidence Type</label>
                <select
                  id="mediaType"
                  name="mediaType"
                  value={uploadData.mediaType}
                  onChange={handleInputChange}
                >
                  <option value="image">Photo/Image</option>
                  <option value="video">Video of experiment</option>
                  <option value="document">Digital poster/PPT</option>
                  <option value="text">Reflection journal</option>
                  <option value="audio">Audio Recording</option>
                </select>
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
              >
                <label htmlFor="mediaFile">Upload File</label>
                <input
                  type="file"
                  id="mediaFile"
                  name="mediaFile"
                  onChange={handleFileChange}
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.ppt,.pptx"
                />
                <p className="file-hint">Supports video of experiment, digital poster, PPT, or reflection journal</p>
              </motion.div>
              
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
                  Upload Evidence
                </motion.button>
                <motion.button 
                  type="button" 
                  className="back-btn"
                  onClick={() => setShowUploadForm(false)}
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
            className="portfolios-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <h2>Submitted Portfolios</h2>
            <div className="portfolio-grid">
              {portfolios.map((portfolio, index) => (
                <motion.div 
                  key={portfolio.id} 
                  className="portfolio-card"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 * index, duration: 0.2 }}
                  whileHover={{ 
                    y: -15,
                    boxShadow: "0 25px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(126, 103, 255, 0.4)",
                    transition: { duration: 0.2 }
                  }}
                >
                  <motion.h3
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.05, duration: 0.2 }}
                  >
                    {portfolio.studentName}
                  </motion.h3>
                  <motion.div 
                    className="portfolio-meta"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.1, duration: 0.2 }}
                  >
                    <span><strong>Activity:</strong> {portfolio.activityTitle}</span>
                    <span><strong>Submitted:</strong> {portfolio.submissionDate}</span>
                    <span><strong>Type:</strong> {portfolio.mediaType}</span>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.15, duration: 0.2 }}
                  >
                    <strong>Description:</strong> {portfolio.description}
                  </motion.p>
                  <motion.div 
                    className="portfolio-media"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.2, duration: 0.2 }}
                  >
                    <a href={portfolio.mediaUrl} target="_blank" rel="noopener noreferrer">
                      View {portfolio.mediaType}
                    </a>
                    {portfolio.mediaUrl && portfolio.mediaUrl !== "#" && (
                      <div className="media-preview">
                        {portfolio.mediaType === 'image' && (
                          <img src={portfolio.mediaUrl} alt="Portfolio item" />
                        )}
                        {portfolio.mediaType === 'video' && (
                          <video src={portfolio.mediaUrl} controls />
                        )}
                      </div>
                    )}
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

export default StudentPortfolio;