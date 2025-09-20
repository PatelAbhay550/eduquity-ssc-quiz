'use client';

import { useState } from 'react';
import SSCQuiz from '../components/SSCQuiz';

export default function SSCQuizDemo() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [answeredQuestions, setAnsweredQuestions] = useState([]);
  const [markedForReview, setMarkedForReview] = useState([]);
  const [language, setLanguage] = useState('English');

  // Sample quiz data
  const quizData = {
    examTitle: "SSC GD: General Knowledge",
    rollNumber: "916306000150",
    totalQuestions: 5,
    timeLimit: 180, // 3 minutes for demo
    questions: [
      {
        id: 1,
        text: "The tribal people of which Indian state celebrate Sarhul festival where a sal tree is worshipped for health and prosperity?",
        options: [
          { value: 'A', text: 'Jharkhand' },
          { value: 'B', text: 'Gujarat' },
          { value: 'C', text: 'Rajasthan' },
          { value: 'D', text: 'Meghalaya' }
        ]
      },
      {
        id: 2,
        text: "Who is known as the Father of Indian Constitution?",
        options: [
          { value: 'A', text: 'Mahatma Gandhi' },
          { value: 'B', text: 'Dr. B.R. Ambedkar' },
          { value: 'C', text: 'Jawaharlal Nehru' },
          { value: 'D', text: 'Sardar Patel' }
        ]
      },
      {
        id: 3,
        text: "Which river is known as the 'Sorrow of Bengal'?",
        options: [
          { value: 'A', text: 'Ganges' },
          { value: 'B', text: 'Brahmaputra' },
          { value: 'C', text: 'Damodar' },
          { value: 'D', text: 'Hooghly' }
        ]
      },
      {
        id: 4,
        text: "In which year did India gain independence?",
        options: [
          { value: 'A', text: '1946' },
          { value: 'B', text: '1947' },
          { value: 'C', text: '1948' },
          { value: 'D', text: '1949' }
        ]
      },
      {
        id: 5,
        text: "What is the capital of Himachal Pradesh?",
        options: [
          { value: 'A', text: 'Shimla' },
          { value: 'B', text: 'Manali' },
          { value: 'C', text: 'Dharamshala' },
          { value: 'D', text: 'Kullu' }
        ]
      }
    ]
  };

  const handleAnswerSelect = (questionIndex, answer) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: answer
    }));
    
    // Add to answered questions if not already there
    if (!answeredQuestions.includes(questionIndex)) {
      setAnsweredQuestions(prev => [...prev, questionIndex]);
    }
  };

  const handleQuestionChange = (index) => {
    if (index >= 0 && index < quizData.totalQuestions) {
      setCurrentQuestionIndex(index);
    }
  };

  const handleMarkForReview = (questionIndex) => {
    if (markedForReview.includes(questionIndex)) {
      setMarkedForReview(prev => prev.filter(q => q !== questionIndex));
    } else {
      setMarkedForReview(prev => [...prev, questionIndex]);
    }
  };

  const handleSaveAndNext = (questionIndex) => {
    // Move to next question if not at the end
    if (questionIndex < quizData.totalQuestions - 1) {
      setCurrentQuestionIndex(questionIndex + 1);
    }
  };

  const handleSubmitTest = () => {
    alert('Test submitted successfully!');
    console.log('Selected Answers:', selectedAnswers);
    console.log('Answered Questions:', answeredQuestions);
    console.log('Marked for Review:', markedForReview);
  };

  const handleLanguageChange = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const handleZoomIn = (zoomLevel) => {
    console.log('Zoom level increased to:', zoomLevel);
  };

  const handleZoomOut = (zoomLevel) => {
    console.log('Zoom level decreased to:', zoomLevel);
  };

  const currentQuestion = quizData.questions[currentQuestionIndex];

  return (
    <SSCQuiz
      examTitle={quizData.examTitle}
      rollNumber={quizData.rollNumber}
      totalQuestions={quizData.totalQuestions}
      timeLimit={quizData.timeLimit}
      currentQuestionIndex={currentQuestionIndex}
      question={currentQuestion}
      options={currentQuestion?.options || []}
      onAnswerSelect={handleAnswerSelect}
      onQuestionChange={handleQuestionChange}
      onMarkForReview={handleMarkForReview}
      onSaveAndNext={handleSaveAndNext}
      onSubmitTest={handleSubmitTest}
      answeredQuestions={answeredQuestions}
      markedForReview={markedForReview}
      selectedAnswers={selectedAnswers}
      language={language}
      onLanguageChange={handleLanguageChange}
      onZoomIn={handleZoomIn}
      onZoomOut={handleZoomOut}
      userName="Test Student"
    />
  );
}