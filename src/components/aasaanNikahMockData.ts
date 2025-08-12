// Mock data for the landing page and OTP screen

export const mockRootProps = {
  landingPage: {
    phoneNumber: "",
    userCount: 1000,
    socialProofAvatars: ["A", "B", "C", "D", "E"],
    problems: [
      {
        title: "The Endless Scroll",
        description: "Countless profiles with no meaningful connections",
        icon: "Search"
      },
      {
        title: "The Compatibility Nightmare", 
        description: "Surface-level matching without Islamic values",
        icon: "Puzzle"
      },
      {
        title: "Unverified & Unsafe",
        description: "No proper verification or family involvement", 
        icon: "ShieldX"
      }
    ],
    solutions: [
      {
        title: "Find Your Ideal Match",
        description: "AI-powered compatibility based on Islamic values and preferences",
        icon: "Heart"
      },
      {
        title: "Strengthen Your Marriage",
        description: "Ongoing counseling and Islamic marriage courses",
        icon: "BookOpen"
      },
      {
        title: "Experience a Blessed Journey",
        description: "Complete support from matching to marriage and beyond",
        icon: "Star"
      }
    ],
    features: [
      { title: "Matchmaking", icon: "Heart" },
      { title: "Chat", icon: "MessageCircle" },
      { title: "Assessments", icon: "CheckCircle" },
      { title: "Counseling", icon: "Users" },
      { title: "Verification", icon: "Shield" },
      { title: "Courses", icon: "BookOpen" }
    ],
    appFeatures: [
      { icon: "Heart", text: "Smart Matching" },
      { icon: "Shield", text: "Verified Profiles" },
      { icon: "MessageCircle", text: "Secure Chat" }
    ]
  },
  otpPage: {
    phoneNumber: "+1 (555) 123-4567",
    otpLength: 6,
    resendDelay: 30
  }
};