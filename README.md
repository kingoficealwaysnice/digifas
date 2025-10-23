# DigiFAS - Digital Formative Assessment System

A Digital Tool for 360° Assessment of Activity-Based Learning aligned with NEP-2020.

![DigiFAS Dashboard](public/logo192.png)

## Overview

DigiFAS (Digital Formative Assessment System) is a comprehensive educational technology solution designed to facilitate competency-based learning assessment aligned with the National Education Policy 2020 (NEP-2020). The system provides a holistic approach to evaluating student performance through multiple assessment methods and real-time feedback mechanisms.

## Features

### 1. Activity Design Hub
- Teachers upload instructions for project/activity
- Multimedia format support (video, animation, text)
- Interactive activity creation interface

### 2. Student Portfolio Creation
- Students upload evidence of learning
- Support for various media types:
  - Video of experiments
  - Digital posters
  - PPT presentations
  - Reflection journals

### 3. Rubric-Based Assessment
- Aligned with NEP-2020 competencies:
  - Creativity
  - Collaboration
  - Critical Thinking
  - Communication
  - Conceptual Understanding
- 5-point rating scale for each competency

### 4. Peer + Self-Assessment
- Students rate each other's work (peer review)
- Self-reflection capabilities
- Collaborative evaluation tools

### 5. Real-Time Feedback
- Instant text/audio/video comments from teachers
- Multi-format feedback support
- Unread indicators for new feedback

### 6. AI-Generated Progress Analytics
- Graphs showing student growth over time
- Personalized suggestions for improvement
- Competency snapshot visualization

### 7. Gamification
- Badges for motivation:
  - "Best Collaborator"
  - "Creative Thinker"
  - "Critical Thinker"
  - "Effective Communicator"
  - "Concept Master"
  - "Innovation Champion"
- Points system with redemption options
- Class leaderboard

## Example Implementation: Water Quality Testing

The system includes a demonstration activity on water quality testing in local areas:
- Students collect water samples from home/school surroundings
- Perform simple experiments (pH paper, transparency, smell/taste analysis)
- Record process (photo/video) and upload
- Create digital posters on water conservation
- Peer-assess each other's findings using rubric
- Generate holistic progress cards

## Tech Stack

- **Frontend**: React with Vite
- **Animations**: Framer Motion, React Spring
- **Styling**: CSS3 with modern features
- **State Management**: React Hooks
- **Build Tool**: Vite
- **Package Manager**: npm

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/kingoficealwaysnice/digifas.git
   ```

2. Navigate to the project directory:
   ```bash
   cd digifas
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Build for production:
   ```bash
   npm run build
   ```

## Project Structure

```
src/
├── components/
│   ├── ActivityDesignHub.jsx
│   ├── StudentPortfolio.jsx
│   ├── RubricAssessment.jsx
│   ├── PeerSelfAssessment.jsx
│   ├── FeedbackSystem.jsx
│   ├── AnalyticsDashboard.jsx
│   └── Gamification.jsx
├── pages/
│   └── WaterQualityDemo.jsx
├── App.jsx
├── App.css
└── main.jsx
```

## Hackathon Showcase Features

- Optimized for fixed resolution of 1710x1112 pixels
- Beautiful UI/UX with dark theme and gradient effects
- Smooth animations and transitions
- Zero UI bugs and glitches
- PWA capabilities for offline access
- Responsive design for multiple device sizes

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Bhavya Gupta** - *Initial work* - [kingoficealwaysnice](https://github.com/kingoficealwaysnice)

## Acknowledgments

- Inspired by igloo.inc design aesthetics
- Apple.com scrolling and animation effects
- NEP-2020 competency framework