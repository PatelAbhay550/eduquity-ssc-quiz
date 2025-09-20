"use client";

import { useState, useEffect } from "react";

export default function SSCQuiz({
  examTitle = "SSC GD: General Knowledge",
  rollNumber = "91000000150",
  totalQuestions = 5,
  timeLimit = 180, // in seconds
  currentQuestionIndex = 0,
  question = {},
  options = [],
  onAnswerSelect,
  onQuestionChange,
  onMarkForReview,
  onSaveAndNext,
  onSubmitTest,
  answeredQuestions = [],
  markedForReview = [],
  selectedAnswers = {},
  language = "English",
  onLanguageChange,
  onZoomIn,
  onZoomOut,
  userName = "Student",
}) {
  const [timeLeft, setTimeLeft] = useState(timeLimit);
  const [showSubmitDialog, setShowSubmitDialog] = useState(false);
  const [videoStream, setVideoStream] = useState(null);
  const [videoPermission, setVideoPermission] = useState('pending'); // 'pending', 'granted', 'denied'
  const [showVideoPrompt, setShowVideoPrompt] = useState(true);

  // Timer countdown
  useEffect(() => {
    if (timeLeft > 0) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [timeLeft]);

  // Request video permission and start stream
  const requestVideoAccess = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 280, height: 160 }, 
        audio: false 
      });
      setVideoStream(stream);
      setVideoPermission('granted');
      setShowVideoPrompt(false);
    } catch (error) {
      console.error('Error accessing camera:', error);
      setVideoPermission('denied');
      setShowVideoPrompt(false);
    }
  };

  // Cleanup video stream
  useEffect(() => {
    return () => {
      if (videoStream) {
        videoStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [videoStream]);

  // Format time display
  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${minutes.toString().padStart(2, "0")} : ${secs
      .toString()
      .padStart(2, "0")}`;
  };

  // Calculate "Last XX Minutes" display
  const getLastMinutesDisplay = () => {
    const minutes = Math.ceil(timeLeft / 60);
    return `Last ${minutes.toString().padStart(2, "0")} Minutes`;
  };

  // Get question status
  const getQuestionStatus = (index) => {
    if (answeredQuestions.includes(index)) return "answered";
    if (markedForReview.includes(index)) return "marked";
    return "not-answered";
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-2">
        <div className="flex items-center justify-between">
             <div className="w-6 h-6 bg-teal-500 rounded flex items-center justify-center mr-2">
                    <span className="text-white font-bold text-xs ">a</span>
                </div>
                <span className="text-teal-600 font-bold text-sm">abhay</span>
                <div className="flex items-center space-x-2 mb-1 ml-2 mr-4">
               
                <button
                    onClick={onZoomOut}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600 ml-4"
                >
                    Zoom (-)
                </button>
                <button
                    onClick={onZoomIn}
                    className="bg-blue-500 text-white px-3 py-1 rounded text-xs hover:bg-blue-600"
                >
                    Zoom (+)
                </button>
            </div>
        {/* Centered - Logo and exam info */}
        <div className="flex-1 flex  items-center justify-center ">
            
            <div className="flex flex-col items-center justify-center">
                <div className="text-xs text-gray-600 font-semibold">{examTitle} - विकास...</div>
                <div className="text-xs text-gray-500 mt-1">Roll No : {rollNumber}</div>
            </div>
        </div>
          <div className="flex items-center space-x-4">
            <a
              href="https://github.com/PatelAbhay550/eduquity-ssc-quiz"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-blue-500 text-white px-2 py-1 rounded text-xs hover:bg-blue-600 transition-colors"
            >
              📱 View on GitHub
            </a>
            
            <div className="text-xs text-gray-600">Time Left</div>
            <div className="text-lg font-bold text-red-600">
              {formatTime(timeLeft)}
            </div>
            
            {/* User avatars */}
            <div className="flex space-x-1">
              <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
              <div className="w-8 h-8 bg-gray-400 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

    {/* Second Header Row */}
        <div className="bg-white border-b border-gray-200 px-4 py-2">
          <div className="flex items-center justify-between">
            {/* Question controls */}
            <div className="flex items-center space-x-2">
            <div className="flex flex-col justify-center">
              <div className="flex space-x-4">
                <button className="text-sm font-medium text-orange-600 underline">
                SYMBOLS
                </button>
                <button className="text-sm font-medium text-orange-600 underline">
                INSTRUCTIONS
                </button>
              </div>
            </div>
            <span className="text-sm font-medium text-gray-700 ml-4 self-center">
              Question No. {currentQuestionIndex + 1}
            </span>
            </div>

            {/* Center - Action Buttons */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => onMarkForReview && onMarkForReview(currentQuestionIndex)}
              className="bg-blue-500 text-white px-4 py-1 rounded text-md hover:bg-blue-600"
            >
              Mark for Review
            </button>
            <button
              onClick={() => onSaveAndNext && onSaveAndNext(currentQuestionIndex)}
              className="bg-blue-600 text-white px-4 py-1 rounded text-md hover:bg-blue-700"
            >
              Save & Next
            </button>
            <button
              onClick={() => setShowSubmitDialog(true)}
              className="bg-blue-600 text-white px-4 py-1 rounded text-md hover:bg-green-700"
            >
              Submit Test
            </button>
          </div>

          {/* Right side - Stats and Language */}
          <div className="flex flex-col items-center justify-center space-x-4">
            <div className="flex items-center space-x-1">
              <span className="text-md text-gray-600">Total Questions Answered:</span>
              <span className="text-lg font-bold bg-yellow-300 px-2 text-red-600 ">{answeredQuestions.length}</span>
            </div>
            
            <div className="text-right">
              <div className="text-xl font-bold text-red-600">{getLastMinutesDisplay()}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar - Question Navigation */}
        <div className="w-72 bg-white border-r border-gray-200 min-h-screen">
          {/* Navigation Header */}
          <div className="p-4 border-b border-gray-200">
            
            
            <div className="bg-green-600 text-white px-3 py-1 rounded text-sm font-medium inline-block">
              PART-A
            </div>
          </div>

          {/* Quiz Section */}
          <div className="p-4">
            <div className="text-sm font-medium text-gray-700 mb-3">Quiz</div>
            
            {/* Navigation arrows with 1/1 */}
            <div className="flex items-center justify-center mb-4">
              <button className="text-gray-400 text-xl px-2">‹</button>
              <div className="mx-4 text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">1/1</div>
              <button className="text-gray-400 text-xl px-2">›</button>
            </div>
            
            <div className="grid grid-cols-5 gap-2 mb-6">
              {Array.from({ length: totalQuestions }, (_, index) => {
                const status = getQuestionStatus(index);
                const isActive = index === currentQuestionIndex;
                
                return (
                  <button
                    key={index}
                    onClick={() => onQuestionChange && onQuestionChange(index)}
                    className={`
                      w-10 h-10 rounded text-sm font-medium transition-colors text-white
                      ${
                        isActive
                          ? "bg-blue-600"
                          : status === "answered"
                          ? "bg-green-500"
                          : status === "marked"
                          ? "bg-yellow-500"
                          : "bg-blue-500 hover:bg-blue-600"
                      }
                    `}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>

            {/* Analysis Section */}
            <div className="border-t border-gray-200 pt-4">
              <div className="text-sm font-medium text-gray-700 mb-3">PART-A Analysis</div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Answered</span>
                  <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-sm font-medium">
                    {answeredQuestions.length}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Not Answered</span>
                  <span className="bg-gray-100 text-gray-800 px-2 py-1 rounded text-sm font-medium">
                    {totalQuestions - answeredQuestions.length}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Video Section */}
          <div className="mx-4 mb-4">
            {showVideoPrompt && videoPermission === 'pending' ? (
              <div className="bg-gray-800 h-40 rounded flex flex-col items-center justify-center text-white p-4">
                <div className="mb-3 text-center">
                  <div className="text-sm font-medium mb-2">Camera Access Required</div>
                  <div className="text-xs text-gray-300 mb-3">
                    For exam security, please allow camera access
                  </div>
                </div>
                <button
                  onClick={requestVideoAccess}
                  className="bg-blue-600 text-white px-4 py-2 rounded text-sm hover:bg-blue-700 transition-colors"
                >
                  Allow Camera Access
                </button>
              </div>
            ) : videoPermission === 'granted' && videoStream ? (
              <div className="bg-gray-800 h-40 rounded overflow-hidden relative">
                <video
                  ref={(video) => {
                    if (video && videoStream) {
                      video.srcObject = videoStream;
                    }
                  }}
                  autoPlay
                  muted
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-2 left-2 bg-red-600 text-white px-2 py-1 rounded text-xs">
                  ● LIVE
                </div>
              </div>
            ) : videoPermission === 'denied' ? (
              <div className="bg-gray-800 h-40 rounded flex flex-col items-center justify-center text-white p-4">
                <div className="mb-3 text-center">
                  <div className="text-sm font-medium mb-2">⚠️ Camera Access Denied</div>
                  <div className="text-xs text-gray-300 mb-3">
                    Please enable camera access in your browser settings and refresh the page
                  </div>
                </div>
                <button
                  onClick={() => window.location.reload()}
                  className="bg-gray-600 text-white px-4 py-2 rounded text-sm hover:bg-gray-700 transition-colors"
                >
                  Refresh Page
                </button>
              </div>
            ) : (
              <div className="bg-gray-800 h-40 rounded flex items-center justify-center text-white">
                <div className="text-sm">Initializing camera...</div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col">

          {/* Question Content */}
          <div className="flex-1 p-6 bg-white">
            <div className="max-w-4xl">
              {/* Question Navigation Arrow */}
              <div className="flex items-center mb-6">
                <button 
                  onClick={() => onQuestionChange && onQuestionChange(Math.max(0, currentQuestionIndex - 1))}
                  className="text-blue-500 text-3xl mr-4 hover:text-blue-700"
                >
                  ◄
                </button>
              </div>

              {/* Question Text */}
              <div className="mb-8">
                <p className="text-lg text-gray-800 leading-relaxed">
                  {question.text || "The tribal people of which Indian state celebrate Sarhul festival where a sal tree is worshipped for health and prosperity?"}
                </p>
              </div>

              {/* Options */}
              <div className="space-y-4">
                {(options.length > 0 ? options : [
                  { value: 'A', text: 'Jharkhand' },
                  { value: 'B', text: 'Gujarat' },
                  { value: 'C', text: 'Rajasthan' },
                  { value: 'D', text: 'Meghalaya' }
                ]).map((option, index) => (
                  <label
                    key={index}
                    className="flex items-start space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded"
                  >
                    <input
                      type="radio"
                      name={`question-${currentQuestionIndex}`}
                      value={option.value}
                      checked={selectedAnswers[currentQuestionIndex] === option.value}
                      onChange={() => onAnswerSelect && onAnswerSelect(currentQuestionIndex, option.value)}
                      className="w-4 h-4 text-blue-600 mt-1"
                    />
                    <span className="text-gray-800">{option.text}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Submit Confirmation Dialog */}
      {showSubmitDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Submit Test</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to submit the test? You won't be able to make changes after submission.
            </p>
            <div className="flex space-x-3">
              <button
                onClick={() => setShowSubmitDialog(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded text-gray-700 hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setShowSubmitDialog(false);
                  onSubmitTest && onSubmitTest();
                }}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              >
                Submit Test
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}