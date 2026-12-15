import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import ExamApp from '../../shared/exam-kit/ExamApp.jsx';
import config from './exam.config.js';

ReactDOM.createRoot(document.getElementById('root')).render(<ExamApp config={config} />);
