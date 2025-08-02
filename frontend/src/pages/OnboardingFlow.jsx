import React, { useState } from 'react';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { FiUser, FiSettings, FiZap, FiPlay, FiCheck } from 'react-icons/fi';

const OnboardingFlow = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState([]);

  const steps = [
    {
      id: 1,
      title: 'Sign Up',
      description: 'Social login options',
      icon: FiUser,
      content: 'Welcome! Your account has been created successfully.'
    },
    {
      id: 2,
      title: 'Bot Setup',
      description: 'Connect WhatsApp/Email/Website',
      icon: FiSettings,
      content: 'Connect your communication channels to start receiving messages.'
    },
    {
      id: 3,
      title: 'Train AI',
      description: 'Upload past tickets or FAQs',
      icon: FiZap,
      content: 'Upload your existing knowledge base to train the AI.'
    },
    {
      id: 4,
      title: 'Launch',
      description: '1-click go-live',
      icon: FiPlay,
      content: 'Everything is ready! Click launch to start serving customers.'
    }
  ];

  const handleStepComplete = (stepId) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps([...completedSteps, stepId]);
    }
    if (stepId < steps.length) {
      setCurrentStep(stepId + 1);
    }
  };

  return (
    <DashboardLayout>
      <div className="onboarding-flow">
        <div className="onboarding-header">
          <h1>Welcome to QuickDesk AI</h1>
          <p>Let's get you set up in just 4 simple steps</p>
        </div>

        <div className="onboarding-progress">
          {steps.map((step) => {
            const Icon = step.icon;
            const isCompleted = completedSteps.includes(step.id);
            const isCurrent = currentStep === step.id;
            
            return (
              <div 
                key={step.id} 
                className={`progress-step ${isCurrent ? 'current' : ''} ${isCompleted ? 'completed' : ''}`}
              >
                <div className="step-icon">
                  {isCompleted ? <FiCheck /> : <Icon />}
                </div>
                <div className="step-content">
                  <h3>{step.title}</h3>
                  <p>{step.description}</p>
                </div>
                {step.id < steps.length && <div className="step-connector" />}
              </div>
            );
          })}
        </div>

        <div className="onboarding-main">
          <div className="step-card">
            <h2>Step {currentStep}: {steps[currentStep - 1].title}</h2>
            <p>{steps[currentStep - 1].content}</p>
            
            <div className="step-actions">
              {currentStep > 1 && (
                <button 
                  className="btn btn-outline"
                  onClick={() => setCurrentStep(currentStep - 1)}
                >
                  Previous
                </button>
              )}
              <button 
                className="btn btn-primary"
                onClick={() => handleStepComplete(currentStep)}
              >
                {currentStep === steps.length ? 'Launch' : 'Continue'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default OnboardingFlow;
