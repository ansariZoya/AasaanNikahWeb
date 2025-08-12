// screens/BlessedConnectionsForm.tsx
"use client";

import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Check,
  Sparkles,
} from 'lucide-react';

// === TYPES ===
interface FormData {
  purpose: string;
  profileFor: string;
  gender: string;
  selectedAvatar: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  maritalStatus: string;
  country: string;
  state: string;
  city: string;
  languages: string[];
  height: string;
  complexion: string;
  muslimType: string;
  manhaj: string;
  salahPractice: string;
  beardPractice: string;
  hijabPractice: string;
  miladDargah: string;
  islamicEducation: string;
  knowledgeSources: string[];
  onlineExamples: string;
  booksExamples: string;
  polygyny: string;
  secularEducation: string;
  profession: string;
  coreTraits: string[];
  hobbies: string[];
  aboutMe: string;
  partnerPreferences: string;
}

interface StepSubStep {
  title: string;
  subtitle?: string;
  content: React.ReactNode;
}

interface StepData {
  subSteps: StepSubStep[];
}

interface BlessedConnectionsFormProps {
  onNavigate?: (screen: string) => void;
}

// === CARD COMPONENT (Glassmorphism Container) ===
interface CardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const Card: React.FC<CardProps> = ({ children, className = "", onClick }) => (
  <div
    className={`bg-white/30 backdrop-blur-lg rounded-2xl border border-white/20 shadow-lg shadow-pink-500/10 hover:shadow-xl hover:shadow-pink-500/20 transition-all duration-300 ${className}`}
    onClick={onClick}
  >
    <div className="relative overflow-hidden rounded-2xl">{children}</div>
  </div>
);

// === SELECTION CARD COMPONENT ===
interface SelectionCardProps {
  title: string;
  subtitle?: string;
  value: string;
  selected: boolean;
  onSelect: (value: string) => void;
}

const SelectionCard: React.FC<SelectionCardProps> = ({ title, subtitle, value, selected, onSelect }) => (
  <Card
    className={`p-5 cursor-pointer transition-all duration-300 hover:scale-105 ${
      selected
        ? 'border-emerald-400/50 bg-emerald-50/50 ring-1 ring-emerald-400/30'
        : 'hover:bg-white/40'
    }`}
    onClick={() => onSelect(value)}
  >
    <div className="flex items-center space-x-4">
      <div
        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
          selected ? 'border-emerald-500 bg-emerald-500 shadow-lg shadow-emerald-500/25' : 'border-gray-300'
        }`}
      >
        {selected && <div className="w-2 h-2 bg-white rounded-full animate-pulse" />}
      </div>
      <div className="flex-1">
        <h3
          className={`font-medium transition-colors duration-300 ${
            selected ? 'text-emerald-700' : 'text-gray-900'
          }`}
        >
          {title}
        </h3>
        {subtitle && (
          <p
            className={`text-sm transition-colors duration-300 ${
              selected ? 'text-emerald-600' : 'text-gray-600'
            }`}
          >
            {subtitle}
          </p>
        )}
      </div>
    </div>
  </Card>
);

// === AVATAR CARD ===
interface AvatarCardProps {
  avatar: string;
  selected: boolean;
  onSelect: (value: string) => void;
}

const AvatarCard: React.FC<AvatarCardProps> = ({ avatar, selected, onSelect }) => (
  <div
    className={`w-16 h-16 rounded-full cursor-pointer transition-all duration-300 transform hover:scale-110 ${
      selected
        ? 'ring-2 ring-emerald-500 bg-emerald-50/50 shadow-lg shadow-emerald-500/25'
        : 'bg-white/40 hover:bg-white/60 shadow-md hover:shadow-lg'
    } flex items-center justify-center text-2xl backdrop-blur-sm border border-white/20`}
    onClick={() => onSelect(avatar)}
  >
    {avatar}
  </div>
);

// === CHIP COMPONENT ===
interface ChipProps {
  children: React.ReactNode;
  selected: boolean;
  onClick: () => void;
}

const Chip: React.FC<ChipProps> = ({ children, selected, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 ${
      selected
        ? 'bg-gradient-to-r from-emerald-500 via-pink-500 to-rose-500 text-white shadow-lg shadow-pink-500/25'
        : 'bg-white/40 text-gray-700 hover:bg-white/60 backdrop-blur-sm border border-white/20'
    }`}
  >
    {children}
  </button>
);

// === FLOATING INPUT ===
interface FloatingInputProps {
  label: string;
  type?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  multiline?: boolean;
}

const FloatingInput: React.FC<FloatingInputProps> = ({
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  multiline = false,
}) => (
  <div className="relative group">
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        rows={4}
        className="w-full p-4 pt-6 rounded-2xl border border-white/30 bg-white/40 backdrop-blur-sm focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/50 transition-all duration-300 text-gray-900 placeholder-transparent peer resize-none shadow-sm hover:shadow-md"
      />
    ) : (
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full p-4 pt-6 rounded-2xl border border-white/30 bg-white/40 backdrop-blur-sm focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/50 transition-all duration-300 text-gray-900 placeholder-transparent peer shadow-sm hover:shadow-md"
      />
    )}
    <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 peer-focus:top-2 peer-focus:text-xs peer-focus:text-emerald-600">
      {label}
    </label>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/10 to-emerald-400/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
  </div>
);

// === DROPDOWN ===
interface DropdownProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
  placeholder: string;
}

const Dropdown: React.FC<DropdownProps> = ({ label, value, onChange, options, placeholder }) => (
  <div className="relative group">
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full p-4 pt-6 rounded-2xl border border-white/30 bg-white/40 backdrop-blur-sm focus:border-emerald-400/50 focus:ring-1 focus:ring-emerald-400/50 transition-all duration-300 text-gray-900 peer appearance-none shadow-sm hover:shadow-md"
    >
      <option value="">{placeholder}</option>
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
    <label className="absolute left-4 top-2 text-xs text-gray-500 transition-all duration-200">
      {label}
    </label>
    <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none">
      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-pink-400/10 to-emerald-400/10 opacity-0 group-focus-within:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
  </div>
);

// === MULTI-SELECT ===
interface MultiSelectProps {
  label: string;
  values: string[];
  onChange: (values: string[]) => void;
  options: string[];
}

const MultiSelect: React.FC<MultiSelectProps> = ({ label, values, onChange, options }) => (
  <div className="space-y-3">
    <label className="block text-gray-700 font-medium">{label}</label>
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <Chip
          key={option}
          selected={values.includes(option)}
          onClick={() =>
            onChange(
              values.includes(option)
                ? values.filter((v) => v !== option)
                : [...values, option]
            )
          }
        >
          {option}
        </Chip>
      ))}
    </div>
  </div>
);

// === MAIN COMPONENT ===
const BlessedConnectionsForm: React.FC<BlessedConnectionsFormProps> = ({ onNavigate }) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [currentSubStep, setCurrentSubStep] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState<boolean>(false);
  
  // Form data state
  const [formData, setFormData] = useState<FormData>({
    purpose: '',
    profileFor: '',
    gender: '',
    selectedAvatar: '',
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    maritalStatus: '',
    country: '',
    state: '',
    city: '',
    languages: [],
    height: '',
    complexion: '',
    muslimType: '',
    manhaj: '',
    salahPractice: '',
    beardPractice: '',
    hijabPractice: '',
    miladDargah: '',
    islamicEducation: '',
    knowledgeSources: [],
    onlineExamples: '',
    booksExamples: '',
    polygyny: '',
    secularEducation: '',
    profession: '',
    coreTraits: [],
    hobbies: [],
    aboutMe: '',
    partnerPreferences: '',
  });

  const totalSteps = 6;
  const stepTitles = [
    "Getting Started",
    "Basic Details",
    "Islamic Practice",
    "Education & Career",
    "Personality & About Me",
    "Partner Preferences",
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Update form data
  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const toggleArrayValue = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: (prev[field] as string[]).includes(value)
        ? (prev[field] as string[]).filter((item) => item !== value)
        : [...(prev[field] as string[]), value],
    }));
  };

  const nextStep = () => {
    const currentStepData = getStepData(currentStep);
    const subSteps = currentStepData?.subSteps || [];

    if (currentSubStep < subSteps.length - 1) {
      setCurrentSubStep((prev) => prev + 1);
    } else if (currentStep < totalSteps) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev + 1);
        setCurrentSubStep(0);
        setIsTransitioning(false);
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 100);
      }, 300);
    } else {
      // Final step: complete
      setTimeout(() => {
        onNavigate?.('thank-you'); // ✅ Navigate to thank you screen
      }, 1000);
    }
  };

  const prevStep = () => {
    if (currentSubStep > 0) {
      setCurrentSubStep((prev) => prev - 1);
    } else if (currentStep > 1) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentStep((prev) => prev - 1);
        const prevStepData = getStepData(currentStep - 1);
        setCurrentSubStep((prevStepData?.subSteps.length || 1) - 1);
        setIsTransitioning(false);
        setIsVisible(false);
        setTimeout(() => setIsVisible(true), 100);
      }, 300);
    }
  };

  // Dynamic step data
  const getStepData = (step: number): StepData => {
    const stepData: Record<number, StepData> = {
      1: {
        subSteps: [
          {
            title: "What brought you here today?",
            subtitle: "Choose your journey with us",
            content: (
              <div className="space-y-4">
                {(['matchmaking', 'counseling', 'both'] as const).map((purpose) => (
                  <SelectionCard
                    key={purpose}
                    title={purpose === 'matchmaking' ? 'Matchmaking' : purpose === 'counseling' ? 'Counseling' : 'Both'}
                    subtitle={
                      purpose === 'matchmaking'
                        ? 'To find a spouse'
                        : purpose === 'counseling'
                        ? 'For marital or pre-marital guidance'
                        : 'Complete matrimonial support'
                    }
                    value={purpose}
                    selected={formData.purpose === purpose}
                    onSelect={(value) => updateFormData('purpose', value)}
                  />
                ))}
              </div>
            ),
          },
          {
            title: "I'm creating this profile for:",
            subtitle: "We'll personalize your experience",
            content: (
              <div className="space-y-4">
                {(['myself', 'son', 'daughter', 'sibling', 'relative'] as const).map((profileFor) => (
                  <SelectionCard
                    key={profileFor}
                    title={
                      profileFor === 'myself'
                        ? 'Myself'
                        : profileFor === 'son'
                        ? 'My Son'
                        : profileFor === 'daughter'
                        ? 'My Daughter'
                        : profileFor === 'sibling'
                        ? 'My Sibling'
                        : 'My Relative/Friend'
                    }
                    value={profileFor}
                    selected={formData.profileFor === profileFor}
                    onSelect={(value) => updateFormData('profileFor', value)}
                  />
                ))}
              </div>
            ),
          },
        ],
      },
      2: {
        subSteps: [
          {
            title: "Gender",
            content: (
              <div className="space-y-4">
                {(['male', 'female'] as const).map((gender) => (
                  <SelectionCard
                    key={gender}
                    title={gender === 'male' ? 'Male' : 'Female'}
                    value={gender}
                    selected={formData.gender === gender}
                    onSelect={(value) => updateFormData('gender', value)}
                  />
                ))}
              </div>
            ),
          },
          {
            title: "Choose an Avatar",
            subtitle: "Pick one that represents you",
            content: (
              <div className="grid grid-cols-4 gap-4 justify-items-center">
                {['👤', '🧔', '👱‍♂️', '👨‍💼', '🧕', '👩‍💼', '👩‍🎓', '👸'].map((avatar) => (
                  <AvatarCard
                    key={avatar}
                    avatar={avatar}
                    selected={formData.selectedAvatar === avatar}
                    onSelect={(value) => updateFormData('selectedAvatar', value)}
                  />
                ))}
              </div>
            ),
          },
        ],
      },
      3: {
        subSteps: [
          {
            title: "What's your name?",
            content: (
              <div className="space-y-4">
                <FloatingInput
                  label="First Name"
                  value={formData.firstName}
                  onChange={(value) => updateFormData('firstName', value)}
                  placeholder="Enter first name"
                />
                <FloatingInput
                  label="Last Name"
                  value={formData.lastName}
                  onChange={(value) => updateFormData('lastName', value)}
                  placeholder="Enter last name"
                />
              </div>
            ),
          },
          {
            title: "Manhaj / Maslak",
            subtitle: "Your Islamic methodology",
            content: (
              <div className="space-y-4">
                {[
                  { value: 'salafi', label: 'Salafi / Ahle Hadith' },
                  { value: 'deobandi', label: 'Deobandi / Jamati' },
                  { value: 'hanafi', label: 'Hanafi (General)' },
                  { value: 'barelvi', label: 'Sunni / Barelvi' },
                  { value: 'just-muslim', label: 'I only call myself a Muslim' },
                  { value: 'dont-know', label: "I don't know" },
                ].map((option) => (
                  <SelectionCard
                    key={option.value}
                    title={option.label}
                    subtitle={`Select if you follow ${option.label}`}
                    value={option.value}
                    selected={formData.manhaj === option.value}
                    onSelect={(value) => updateFormData('manhaj', value)}
                  />
                ))}
              </div>
            ),
          },
        ],
      },
      4: {
        subSteps: [
          {
            title: "Highest Secular Education",
            content: (
              <div className="space-y-4">
                {[
                  { value: 'phd', label: 'PhD / Doctorate' },
                  { value: 'postgrad', label: 'Post-Graduate (Masters, MBA, etc.)' },
                  { value: 'graduate', label: 'Graduate (Bachelors, etc.)' },
                  { value: 'diploma', label: 'Diploma / Undergraduate' },
                  { value: 'highschool', label: '12th / High School' },
                  { value: 'below10th', label: '10th or Below' },
                ].map((option) => (
                  <SelectionCard
                    key={option.value}
                    title={option.label}
                    subtitle={`Select if you have ${option.label}`}
                    value={option.value}
                    selected={formData.secularEducation === option.value}
                    onSelect={(value) => updateFormData('secularEducation', value)}
                  />
                ))}
              </div>
            ),
          },
          {
            title: "Profession",
            content: (
              <Dropdown
                label="Select your profession"
                value={formData.profession}
                onChange={(value) => updateFormData('profession', value)}
                placeholder="Choose profession"
                options={[
                  'Software Engineer',
                  'Teacher',
                  'Doctor',
                  'Engineer',
                  'Business Owner',
                  'Accountant',
                  'Lawyer',
                  'Nurse',
                  'Designer',
                  'Marketing Professional',
                  'Student',
                  'Homemaker',
                  'Islamic Scholar',
                  'Consultant',
                  'Manager',
                  'Sales Professional',
                  'Government Employee',
                  'Freelancer',
                  'Other',
                ]}
              />
            ),
          },
        ],
      },
      5: {
        subSteps: [
          {
            title: "Core Traits",
            subtitle: "What describes you best? (Select multiple)",
            content: (
              <div className="grid grid-cols-2 gap-3">
                {[
                  'Patient',
                  'Kind',
                  'Introverted',
                  'Extroverted',
                  'Thoughtful',
                  'Ambitious',
                  'Easygoing',
                  'Responsible',
                  'Humble',
                  'Optimistic',
                  'Honest',
                  'Supportive',
                ].map((trait) => (
                  <Chip
                    key={trait}
                    selected={formData.coreTraits.includes(trait)}
                    onClick={() => toggleArrayValue('coreTraits', trait)}
                  >
                    {trait}
                  </Chip>
                ))}
              </div>
            ),
          },
          {
            title: "About Me",
            subtitle: "Briefly introduce yourself",
            content: (
              <FloatingInput
                label="Tell us about yourself"
                value={formData.aboutMe}
                onChange={(value) => updateFormData('aboutMe', value)}
                placeholder="Share what makes you unique, your goals, interests, and what's important to you..."
                multiline={true}
              />
            ),
          },
        ],
      },
      6: {
        subSteps: [
          {
            title: "Partner Preferences",
            subtitle: "What are you looking for in a spouse?",
            content: (
              <div className="text-center space-y-6">
                <Card className="p-6">
                  <p className="text-gray-700 italic text-sm mb-2">
                    "And among His signs is that He created for you from yourselves mates that you may find tranquility in them"
                  </p>
                  <p className="text-gray-600 text-xs">- Quran 30:21</p>
                </Card>
                <FloatingInput
                  label="Describe your ideal partner"
                  value={formData.partnerPreferences}
                  onChange={(value) => updateFormData('partnerPreferences', value)}
                  placeholder="Describe the qualities, values, lifestyle, and characteristics you're looking for in a partner..."
                  multiline={true}
                />
              </div>
            ),
          },
          {
            title: "Profile Complete!",
            subtitle: "May Allah bless your journey",
            content: (
              <div className="text-center space-y-6">
                <Card className="p-8">
                  <h3 className="font-bold text-gray-900 text-xl mb-4">Barakallahu Feeki!</h3>
                  <p className="text-gray-700 mb-4">Your profile is now complete.</p>
                  <p className="text-gray-600 text-sm italic">"And Allah knows what is best for you."</p>
                </Card>
                <p className="text-gray-600 text-sm">Redirecting...</p>
              </div>
            ),
          },
        ],
      },
    };

    return stepData[step] || { subSteps: [] };
  };

  const currentStepData = getStepData(currentStep);
  const currentSubStepData = currentStepData.subSteps[currentSubStep] || {
    title: '',
    subtitle: '',
    content: null
  };
  const isLastStep = currentStep === totalSteps;
  const isLastSubStep = currentSubStep === currentStepData.subSteps.length - 1;
  const canProceed = isLastStep && isLastSubStep;

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-emerald-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-4 -left-4 w-72 h-72 bg-gradient-to-r from-pink-200/30 to-rose-200/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-4 -right-4 w-96 h-96 bg-gradient-to-r from-emerald-200/30 to-green-200/30 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="w-full max-w-md relative z-10">
        <div
          className={`bg-white/20 backdrop-blur-2xl border border-white/30 rounded-3xl shadow-2xl shadow-pink-500/10 overflow-hidden transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-8 opacity-0 scale-95'
          }`}
          style={{
            transform: `perspective(1000px) rotateX(${(mousePosition.y - (typeof window !== 'undefined' ? window.innerHeight : 0) / 2) * 0.01}deg) rotateY(${(mousePosition.x - (typeof window !== 'undefined' ? window.innerWidth : 0) / 2) * 0.01}deg) ${
              isVisible ? 'translateY(0)' : 'translateY(32px)'
            }`,
          }}
        >
          <div className="p-8">
            {/* Progress Bar */}
            <div className={`mb-8 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <div className="flex items-center justify-between mb-4">
                <h1 className="text-3xl font-serif font-bold bg-gradient-to-r from-emerald-600 via-pink-600 to-rose-600 bg-clip-text text-transparent">
                  Blessed Connections
                </h1>
                <div className="text-emerald-700 bg-white/40 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium border border-white/30 shadow-sm">
                  {currentStep} of {totalSteps}
                </div>
              </div>
              <div className="w-full h-2 bg-white/30 backdrop-blur-sm rounded-full overflow-hidden border border-white/20 shadow-inner">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 via-pink-400 to-rose-400 rounded-full transition-all duration-700 ease-out shadow-lg"
                  style={{ width: `${((currentStep - 1 + currentSubStep * 0.5) / totalSteps) * 100}%` }}
                />
              </div>
              <p className="text-center text-gray-700 mt-3 font-medium text-lg">{stepTitles[currentStep - 1]}</p>
            </div>

            {/* Step Content */}
            <div className={`transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
              <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-gray-900 mb-2">{currentSubStepData.title}</h2>
                {currentSubStepData.subtitle && <p className="text-gray-600">{currentSubStepData.subtitle}</p>}
              </div>
              <div className="mb-8">{currentSubStepData.content}</div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex justify-between">
              <button
                onClick={prevStep}
                disabled={currentStep === 1 && currentSubStep === 0}
                className={`flex items-center space-x-2 px-4 py-3 rounded-2xl font-medium ${
                  currentStep === 1 && currentSubStep === 0
                    ? 'bg-white/20 text-gray-400 cursor-not-allowed'
                    : 'bg-white/40 text-gray-700 hover:bg-white/60 backdrop-blur-sm border border-white/30 shadow-sm hover:shadow-md'
                }`}
              >
                <ChevronLeft size={20} />
                <span>Back</span>
              </button>

              <button
                onClick={nextStep}
                className={`flex items-center space-x-2 px-6 py-3 rounded-2xl font-medium ${
                  canProceed
                    ? 'bg-gradient-to-r from-emerald-500 to-green-500 text-white shadow-lg shadow-emerald-500/25'
                    : 'bg-gradient-to-r from-pink-500 via-rose-500 to-emerald-500 text-white shadow-lg shadow-pink-500/25'
                }`}
              >
                <span>{canProceed ? 'Complete Registration' : 'Continue'}</span>
                {canProceed ? <Check size={20} /> : <ChevronRight size={20} />}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlessedConnectionsForm;