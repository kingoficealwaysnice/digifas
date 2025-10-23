import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSpring, animated } from 'react-spring';

const ActivityDesignHub = ({ onBack }) => {
  const [activities, setActivities] = useState([
    {
      id: 1,
      title: "Water Quality Testing in Local Areas",
      subject: "Science",
      grade: "Grade 8",
      description: "Students collect water samples from home/school surroundings and conduct simple experiments.",
      instructions: "1. Collect water samples from different sources\n2. Test pH levels using pH paper\n3. Observe transparency and smell\n4. Record findings in a table\n5. Create a digital poster on water conservation",
      mediaType: "video",
      mediaUrl: "#",
      createdAt: "2023-05-15"
    }
  ]);
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    grade: '',
    description: '',
    instructions: '',
    mediaType: 'text',
    mediaUrl: ''
  });

  // Spring animation for form elements with 120Hz smoothness
  const formAnimation = useSpring({
    opacity: showForm ? 1 : 0,
    transform: showForm ? 'translateY(0px)' : 'translateY(20px)',
    config: { 
      tension: 300, 
      friction: 25,
      frequency: 0.1
    }
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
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
      setFormData(prev => ({
        ...prev,
        mediaUrl: URL.createObjectURL(file)
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newActivity = {
      id: activities.length + 1,
      ...formData,
      createdAt: new Date().toISOString().split('T')[0]
    };
    setActivities(prev => [...prev, newActivity]);
    setFormData({
      title: '',
      subject: '',
      grade: '',
      description: '',
      instructions: '',
      mediaType: 'text',
      mediaUrl: ''
    });
    setShowForm(false);
  };

  return (
    <div className="activity-design-hub">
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
        <h1>Activity Design Hub</h1>
        <p>Create and manage learning activities for your students</p>
        <p className="feature-description">Teachers upload instructions for project/activity with multimedia format (video, animation, text).</p>
      </motion.div>
      
      <div className="actions-bar">
        <motion.button 
          className="submit-btn"
          onClick={() => setShowForm(true)}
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
          + Create New Activity
        </motion.button>
      </div>
      
      <AnimatePresence>
        {showForm ? (
          <animated.div
            style={formAnimation}
            className="activity-form"
          >
            <motion.h2
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05, duration: 0.2 }}
            >
              Create New Activity
            </motion.h2>
            <form onSubmit={handleSubmit}>
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1, duration: 0.2 }}
              >
                <label htmlFor="title">Activity Title</label>
                <input
                  type="text"
                  id="title"
                  name="title"
                  value={formData.title}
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
                <label htmlFor="subject">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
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
                <label htmlFor="grade">Grade Level</label>
                <input
                  type="text"
                  id="grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleInputChange}
                  required
                />
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.25, duration: 0.2 }}
              >
                <label htmlFor="description">Description</label>
                <textarea
                  id="description"
                  name="description"
                  rows="3"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3, duration: 0.2 }}
              >
                <label htmlFor="instructions">Instructions</label>
                <textarea
                  id="instructions"
                  name="instructions"
                  rows="5"
                  value={formData.instructions}
                  onChange={handleInputChange}
                  required
                ></textarea>
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.35, duration: 0.2 }}
              >
                <label htmlFor="mediaType">Media Type</label>
                <select
                  id="mediaType"
                  name="mediaType"
                  value={formData.mediaType}
                  onChange={handleInputChange}
                >
                  <option value="text">Text Only</option>
                  <option value="image">Image</option>
                  <option value="video">Video</option>
                  <option value="audio">Audio</option>
                  <option value="document">Document</option>
                  <option value="animation">Animation</option>
                </select>
              </motion.div>
              
              <motion.div 
                className="form-group"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4, duration: 0.2 }}
              >
                <label htmlFor="mediaFile">Upload Media File</label>
                <input
                  type="file"
                  id="mediaFile"
                  name="mediaFile"
                  onChange={handleFileChange}
                  accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.ppt,.pptx"
                />
                <p className="file-hint">Supports multimedia format (video, animation, text)</p>
              </motion.div>
              
              <motion.div 
                className="form-actions"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.45, duration: 0.2 }}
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
                  Create Activity
                </motion.button>
                <motion.button 
                  type="button" 
                  className="back-btn"
                  onClick={() => setShowForm(false)}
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
            className="activities-list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.4, ease: "easeOut" }}
          >
            <h2>Existing Activities</h2>
            <div className="activities-container">
              {activities.map((activity, index) => (
                <motion.div 
                  key={activity.id} 
                  className="activity-card"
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
                    {activity.title}
                  </motion.h3>
                  <motion.div 
                    className="activity-meta"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.1, duration: 0.2 }}
                  >
                    <span><strong>Subject:</strong> {activity.subject}</span>
                    <span><strong>Grade:</strong> {activity.grade}</span>
                    <span><strong>Created:</strong> {activity.createdAt}</span>
                  </motion.div>
                  <motion.p
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.15, duration: 0.2 }}
                  >
                    <strong>Description:</strong> {activity.description}
                  </motion.p>
                  <motion.div 
                    className="activity-instructions"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.2, duration: 0.2 }}
                  >
                    <strong>Instructions:</strong>
                    <pre>{activity.instructions}</pre>
                  </motion.div>
                  <motion.div 
                    className="activity-media"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index + 0.25, duration: 0.2 }}
                  >
                    <strong>Media Type:</strong> {activity.mediaType}
                    {activity.mediaUrl && (
                      <div className="media-preview">
                        {activity.mediaType === 'image' && (
                          <img src={activity.mediaUrl} alt="Activity media" />
                        )}
                        {activity.mediaType === 'video' && (
                          <video src={activity.mediaUrl} controls />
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

export default ActivityDesignHub;