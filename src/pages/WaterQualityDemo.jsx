import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WaterQualityDemo = ({ onBack }) => {
  const [currentStep, setCurrentStep] = useState(1);
  
  const steps = [
    {
      id: 1,
      title: "Introduction",
      description: "Welcome to the Water Quality Testing Activity",
      content: `
        This demonstration showcases how DigiFAS facilitates activity-based learning aligned with NEP-2020.
        
        In this activity, students will:
        1. Collect water samples from different sources
        2. Conduct simple experiments to test water quality
        3. Document their findings through photos/videos
        4. Create digital posters on water conservation
        5. Engage in peer assessment and receive teacher feedback
        
        Learning objectives:
        • Understand basic water quality parameters
        • Develop scientific inquiry skills
        • Practice collaboration and communication
        • Apply critical thinking to environmental issues
      `
    },
    {
      id: 2,
      title: "Activity Design",
      description: "How teachers create activities in DigiFAS",
      content: `
        Teachers use the Activity Design Hub to create engaging learning experiences:
        
        Sample Activity: "Water Quality Testing in Local Areas"
        
        Instructions:
        1. Collect water samples from 3 different sources (home, school, public area)
        2. Test pH levels using pH paper strips
        3. Observe and record water transparency
        4. Note any unusual smells or tastes
        5. Take photos of your experimental setup
        6. Create a digital poster on water conservation using Canva or similar tools
        7. Upload all evidence to your portfolio in DigiFAS
        
        Assessment Criteria (NEP-2020 Competencies):
        • Creativity: Innovative approach to testing and presentation
        • Collaboration: Teamwork during group activities
        • Critical Thinking: Analysis of results and conclusions
        • Communication: Clarity of documentation and presentation
        • Conceptual Understanding: Grasp of water quality concepts
      `
    },
    {
      id: 3,
      title: "Student Portfolio",
      description: "How students document their learning",
      content: `
        Students upload evidence of their learning through the Portfolio feature:
        
        Types of evidence:
        • Photos of water sampling process
        • Videos of experiments in action
        • Digital posters on water conservation
        • Written reflections on findings
        • Data tables with recorded measurements
        
        Benefits:
        • Creates a comprehensive learning record
        • Allows for multimodal expression of understanding
        • Enables peer and teacher review
        • Builds a collection of work over time
      `
    },
    {
      id: 4,
      title: "Rubric Assessment",
      description: "Structured evaluation aligned with competencies",
      content: `
        Teachers and peers use rubrics to assess student work:
        
        Sample Assessment for Rahul Sharma's submission:
        
        Creativity: 4/5
        - Excellent poster design with creative visuals
        - Unique approach to presenting data
        
        Collaboration: 3/5
        - Good teamwork during sampling
        - Could improve communication with team members
        
        Critical Thinking: 5/5
        - Thorough analysis of results
        - Valid conclusions drawn from data
        
        Communication: 4/5
        - Clear documentation of process
        - Well-organized poster presentation
        
        Conceptual Understanding: 5/5
        - Strong grasp of water quality concepts
        - Accurate interpretation of test results
      `
    },
    {
      id: 5,
      title: "Peer & Self Assessment",
      description: "360° feedback for holistic development",
      content: `
        Students engage in collaborative evaluation:
        
        Peer Assessment (Priya Patel assessing Rahul Sharma):
        "Rahul demonstrated excellent problem-solving when our pH strips didn't work initially. 
        He suggested using red cabbage indicator as an alternative. His poster was visually appealing 
        and communicated the findings effectively."
        
        Self-Assessment (Rahul Sharma):
        "I felt confident conducting the experiments and recording observations. I could have 
        contributed more during the group discussion phase. I'm proud of my poster design and 
        the alternative testing methods we explored."
        
        Benefits:
        • Develops reflective thinking skills
        • Encourages constructive feedback
        • Builds evaluation capabilities
        • Promotes collaborative learning
      `
    },
    {
      id: 6,
      title: "Real-Time Feedback",
      description: "Immediate guidance from teachers",
      content: `
        Teachers provide timely, personalized feedback:
        
        Sample feedback from Ms. Sharma (Science Teacher):
        "Rahul, excellent work on your water quality project! Your experimental methodology was 
        thorough and your poster design was both creative and informative. For improvement, try 
        to include more quantitative data in your analysis, such as exact pH values and clearer 
        measurements of water clarity. Consider researching local water treatment processes for 
        your next project."
        
        Feedback options in DigiFAS:
        • Text comments for detailed written feedback
        • Audio recordings for personal verbal feedback
        • Video messages for comprehensive guidance
        • Quick rating system for rapid responses
      `
    },
    {
      id: 7,
      title: "Progress Analytics",
      description: "AI-generated insights for growth",
      content: `
        DigiFAS provides data-driven insights on student progress:
        
        Rahul's Progress Report:
        • Overall competency growth: 35% improvement over 3 months
        • Strongest area: Critical Thinking (4.5/5)
        • Area for development: Collaboration (3.2/5)
        • Activity completion rate: 100%
        • Peer assessment participation: Active
        
        Personalized Suggestions:
        1. "Your critical thinking scores show consistent excellence. Challenge yourself with 
           more complex analytical tasks in future projects."
        2. "Collaboration scores indicate room for growth. Seek leadership roles in group activities 
           to strengthen these skills."
        3. "Creativity is a strength. Explore interdisciplinary connections in your projects."
        
        Visual Analytics:
        • Monthly progress graphs
        • Competency radar charts
        • Comparison with class averages
        • Goal tracking dashboards
      `
    },
    {
      id: 8,
      title: "Gamification",
      description: "Motivation through rewards and recognition",
      content: `
        DigiFAS uses gamification to encourage engagement:
        
        Rahul's Achievements:
        • 🎨 Creative Thinker Badge (awarded)
        • 🤝 Team Player Badge (awarded)
        • 🧩 Problem Solver Badge (awarded)
        • 📢 Communicator Badge (in progress)
        • 🧠 Knowledge Master Badge (in progress)
        
        Points System:
        • Activity completion: 20 points
        • Quality evidence submission: 15 points
        • Peer assessment participation: 10 points
        • Teacher feedback received: 25 points
        • Creative solutions: 30 points
        
        Current points: 245
        Rank: #1 in class
        
        Benefits:
        • Increases motivation and engagement
        • Recognizes diverse achievements
        • Encourages consistent participation
        • Builds positive learning habits
      `
    },
    {
      id: 9,
      title: "Holistic Report Card",
      description: "360° assessment aligned with NEP-2020",
      content: `
        DigiFAS generates comprehensive progress reports:
        
        Rahul Sharma - Grade 8
        Water Quality Testing Activity Report
        
        Academic Performance:
        • Scientific Understanding: 4.8/5
        • Experimental Skills: 4.5/5
        • Data Analysis: 4.7/5
        
        NEP-2020 Competencies:
        • Creativity: 4.2/5
        • Collaboration: 3.8/5
        • Critical Thinking: 4.5/5
        • Communication: 4.0/5
        • Conceptual Understanding: 4.3/5
        
        Key Achievements:
        • Developed alternative testing methods
        • Created award-winning digital poster
        • Demonstrated leadership in group work
        
        Areas for Growth:
        • Enhance collaborative communication
        • Expand research beyond assigned tasks
        
        Teacher Comment:
        "Rahul consistently demonstrates excellence in scientific inquiry and creative problem-solving. 
        His ability to think beyond conventional methods is remarkable. Continued focus on teamwork 
        will support his holistic development."
      `
    },
    {
      id: 10,
      title: "Conclusion",
      description: "Transforming assessment with DigiFAS",
      content: `
        DigiFAS successfully transforms activity-based learning assessment through:
        
        Key Benefits:
        • Comprehensive 360° evaluation
        • Alignment with NEP-2020 competencies
        • Real-time feedback and analytics
        • Student engagement through gamification
        • Reduced teacher workload
        • Joyful, experiential learning experience
        
        Implementation Outcomes:
        • Enhanced student engagement (+40% participation)
        • Transparent and inclusive evaluation
        • Improved critical thinking skills
        • Better collaboration among students
        • Data-driven instructional decisions
        
        Future Enhancements:
        • Integration with school management systems
        • Mobile app for on-the-go access
        • AI-powered personalized learning paths
        • Multilingual support for diverse learners
        • Parent portal for home-school connection
        
        DigiFAS represents a significant step toward the NEP-2020 vision of competency-based, 
        experiential education that nurtures the holistic development of every learner.
      `
    }
  ];

  const currentStepData = steps.find(step => step.id === currentStep);

  return (
    <div className="water-quality-demo">
      <motion.button 
        className="back-btn"
        onClick={onBack}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        ← Back to Dashboard
      </motion.button>
      
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1>Water Quality Testing Demonstration</h1>
        <p>See how DigiFAS transforms activity-based learning</p>
      </motion.div>
      
      <div className="demo-container">
        <motion.div 
          className="demo-sidebar"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <h3>Activity Steps</h3>
          <ul>
            {steps.map(step => (
              <motion.li 
                key={step.id} 
                className={currentStep === step.id ? 'active' : ''}
                onClick={() => setCurrentStep(step.id)}
                whileHover={{ x: 10 }}
                whileTap={{ scale: 0.98 }}
              >
                {step.id}. {step.title}
              </motion.li>
            ))}
          </ul>
        </motion.div>
        
        <div className="demo-content">
          <AnimatePresence mode="wait">
            <motion.div 
              className="demo-card"
              key={currentStep}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <h2>{currentStepData.title}</h2>
              <h3>{currentStepData.description}</h3>
              <div className="demo-text">
                <pre>{currentStepData.content}</pre>
              </div>
              
              <div className="demo-navigation">
                <motion.button 
                  className="back-btn"
                  onClick={() => setCurrentStep(prev => Math.max(1, prev - 1))}
                  disabled={currentStep === 1}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Previous
                </motion.button>
                <span className="step-indicator">
                  Step {currentStep} of {steps.length}
                </span>
                <motion.button 
                  className="submit-btn"
                  onClick={() => setCurrentStep(prev => Math.min(steps.length, prev + 1))}
                  disabled={currentStep === steps.length}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Next
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

export default WaterQualityDemo;