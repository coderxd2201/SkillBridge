import { Language } from '../types';

export const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.dashboard': 'Dashboard',
    'nav.roadmap': 'My Roadmap',
    'nav.quests': 'Quests',
    'nav.games': 'Mini-Games',
    'nav.tests': 'Test Center',
    'nav.assistant': 'AI Assistant',
    'nav.galaxy': 'Skill Galaxy',
    'nav.projects': 'Projects',
    'nav.portfolio': 'Portfolio',
    'nav.focus': 'Focus Room',
    'nav.analytics': 'Analytics',
    'nav.settings': 'Settings',

    // Common & Header
    'common.level': 'Level',
    'common.xp': 'XP',
    'common.streak': 'Day Streak',
    'common.continueLearning': 'Continue Learning',
    'common.start': 'Start',
    'common.complete': 'Complete',
    'common.completed': 'Completed',
    'common.inProgress': 'In Progress',
    'common.locked': 'Locked',
    'common.save': 'Save Changes',
    'common.cancel': 'Cancel',
    'common.reset': 'Reset',
    'common.restart': 'Restart',
    'common.submit': 'Submit',
    'common.back': 'Back',
    'common.language': 'Language',
    'common.english': 'English',
    'common.hindi': 'हिन्दी (Hindi)',
    'common.logout': 'Sign Out',
    'common.search': 'Search...',
    'common.viewAll': 'View All',

    // Auth / Login
    'auth.welcomeTitle': 'Bridge Your Skills to Your Dream Career',
    'auth.welcomeSubtitle': 'Personalized AI roadmaps, gamified quests, interactive skill galaxy, and real-world project simulations.',
    'auth.signInGmail': 'Sign in with Gmail',
    'auth.emailLabel': 'Gmail Address',
    'auth.emailPlaceholder': 'student@gmail.com',
    'auth.continueGmail': 'Continue with Gmail',
    'auth.quickDemo': 'Instant Demo Student Login',
    'auth.firstTimeTitle': 'Complete Your Student Profile',
    'auth.firstTimeSubtitle': 'Tell us about your background and choose your target career path so SkillBridge AI can tailor your workspace.',
    'auth.fullName': 'Full Name',
    'auth.institution': 'College / University / School',
    'auth.academicYear': 'Current Year / Role',
    'auth.chooseCareer': 'Choose Your Career Path',
    'auth.skillLevel': 'Current Skill Level',
    'auth.hoursWeek': 'Available Hours / Week',
    'auth.launchWorkspace': 'Launch My Learning OS',

    // Dashboard
    'dash.welcomeBack': 'Welcome back,',
    'dash.subtitle': 'Here is your personalized learning command center for today.',
    'dash.overallProgress': 'Overall Skill Progress',
    'dash.todaysMissions': "Today's Missions",
    'dash.upcomingDeadlines': 'Upcoming Deadlines',
    'dash.weeklyActivity': 'Weekly Learning Activity',
    'dash.recommendedSkills': 'Recommended Skills',
    'dash.achievements': 'Achievements & Badges',
    'dash.recentActivity': 'Recent Activity',
    'dash.aiRecommendation': 'AI Learning Coach',
    'dash.xpToNext': 'XP to next level',

    // Roadmap
    'roadmap.title': 'AI Personalized Roadmap',
    'roadmap.subtitle': 'Generate and track a custom, milestone-driven learning path tailored to your career goal.',
    'roadmap.generator': 'Roadmap Generator',
    'roadmap.goalLabel': 'Skill or Career Goal',
    'roadmap.levelLabel': 'Current Skill Level',
    'roadmap.hoursLabel': 'Hours per Week',
    'roadmap.targetDateLabel': 'Target Completion Date',
    'roadmap.prefLangLabel': 'Preferred Learning Language',
    'roadmap.learningPrefLabel': 'Learning Preference',
    'roadmap.generateBtn': 'Generate AI Roadmap',
    'roadmap.timeline': 'Interactive Skill Timeline',

    // Quests
    'quests.title': 'Quest System',
    'quests.subtitle': 'Complete daily, weekly, skill, and project quests to earn XP and unlock badges.',
    'quests.all': 'All Quests',
    'quests.overallProgress': 'Quest Completion',

    // Mini-Games
    'games.title': 'Interactive Mini-Games',
    'games.subtitle': 'Sharpen coding, logic, and CS fundamentals through playable challenges.',
    'games.playNow': 'Play Game',
    'games.instructions': 'How to Play',
    'games.difficulty': 'Difficulty',
    'games.score': 'Score',

    // Test Center
    'tests.title': 'AI Test Center',
    'tests.subtitle': 'Assess your mastery with topic quizzes, timed tests, and mock assessments.',
    'tests.startTest': 'Start Assessment',
    'tests.history': 'Test History',
    'tests.resultsTitle': 'Assessment Result Dashboard',
    'tests.reviewIncorrect': 'Review Answers & Explanations',
    'tests.topicsImprove': 'Topics Requiring Improvement',
    'tests.nextTasks': 'Recommended Next Tasks',
    'tests.roadmapAdj': 'Suggested Roadmap Adjustments',

    // AI Assistant
    'ai.title': 'AI Study Assistant',
    'ai.subtitle': 'Your intelligent tutor for concepts, notes, debugging, quizzes, and study plans.',
    'ai.placeholder': 'Ask anything in your selected language...',
    'ai.send': 'Send',
    'ai.thinking': 'SkillBridge AI is thinking...',

    // Skill Galaxy
    'galaxy.title': 'Skill Galaxy',
    'galaxy.subtitle': 'Explore your connected skill constellation. Click any planet to inspect mastery and prerequisites.',

    // Projects
    'projects.title': 'Project Simulator',
    'projects.subtitle': 'Build real-world assignments with guided steps, requirements, and AI coaching.',
    'projects.submitProject': 'Mark & Submit Project',

    // Portfolio
    'portfolio.title': 'Student Portfolio',
    'portfolio.subtitle': 'Your verified showcase of mastered skills, completed projects, and milestones.',
    'portfolio.share': 'Copy Shareable Link',

    // Focus Room
    'focus.title': 'Focus Room',
    'focus.subtitle': 'Distraction-free Pomodoro timer linked to your active study tasks.',
    'focus.startSession': 'Start Focus',
    'focus.pause': 'Pause',
    'focus.breakReminder': 'Break Reminders Enabled',

    // Analytics
    'analytics.title': 'Learning Analytics',
    'analytics.subtitle': 'Deep insights into your study consistency, test performance, and skill growth.',

    // Settings
    'settings.title': 'Settings & Preferences',
    'settings.subtitle': 'Manage your profile, language, notifications, and workspace data.',
    'settings.profile': 'Student Profile',
    'settings.preferences': 'Learning & App Preferences',
    'settings.data': 'Data Management',
    'settings.resetDemo': 'Reset Demo Data',
  },
  hi: {
    // Navigation
    'nav.dashboard': 'डैशबोर्ड',
    'nav.roadmap': 'मेरा रोडमैप',
    'nav.quests': 'क्वेस्ट्स',
    'nav.games': 'मिनी-गेम्स',
    'nav.tests': 'टेस्ट सेंटर',
    'nav.assistant': 'AI सहायक',
    'nav.galaxy': 'स्किल गैलेक्सी',
    'nav.projects': 'प्रोजेक्ट्स',
    'nav.portfolio': 'पोर्टफोलियो',
    'nav.focus': 'फोकस रूम',
    'nav.analytics': 'एनालिटिक्स',
    'nav.settings': 'सेटिंग्स',

    // Common & Header
    'common.level': 'स्तर',
    'common.xp': 'XP',
    'common.streak': 'दिन की स्ट्रीक',
    'common.continueLearning': 'सीखना जारी रखें',
    'common.start': 'शुरू करें',
    'common.complete': 'पूरा करें',
    'common.completed': 'पूर्ण',
    'common.inProgress': 'प्रगति पर',
    'common.locked': 'लॉक्ड',
    'common.save': 'सहेजें',
    'common.cancel': 'रद्द करें',
    'common.reset': 'रीसेट',
    'common.restart': 'फिर से शुरू करें',
    'common.submit': 'जमा करें',
    'common.back': 'वापस',
    'common.language': 'भाषा',
    'common.english': 'English',
    'common.hindi': 'हिन्दी (Hindi)',
    'common.logout': 'साइन आउट',
    'common.search': 'खोजें...',
    'common.viewAll': 'सभी देखें',

    // Auth / Login
    'auth.welcomeTitle': 'अपने कौशल को अपने सपनों के करियर से जोड़ें',
    'auth.welcomeSubtitle': 'व्यक्तिगत AI रोडमैप, गेमिफाइड क्वेस्ट्स, इंटरैक्टिव स्किल गैलेक्सी और वास्तविक प्रोजेक्ट सिमुलेशन।',
    'auth.signInGmail': 'Gmail से साइन इन करें',
    'auth.emailLabel': 'Gmail पता',
    'auth.emailPlaceholder': 'student@gmail.com',
    'auth.continueGmail': 'Gmail के साथ जारी रखें',
    'auth.quickDemo': 'तुरंत डेमो छात्र लॉगिन',
    'auth.firstTimeTitle': 'अपनी छात्र प्रोफ़ाइल पूरी करें',
    'auth.firstTimeSubtitle': 'अपनी जानकारी दें और अपना करियर लक्ष्य चुनें ताकि SkillBridge AI आपका वर्कस्पेस तैयार कर सके।',
    'auth.fullName': 'पूरा नाम',
    'auth.institution': 'कॉलेज / विश्वविद्यालय / स्कूल',
    'auth.academicYear': 'वर्तमान वर्ष / भूमिका',
    'auth.chooseCareer': 'अपना करियर विकल्प चुनें',
    'auth.skillLevel': 'वर्तमान कौशल स्तर',
    'auth.hoursWeek': 'प्रति सप्ताह उपलब्ध घंटे',
    'auth.launchWorkspace': 'मेरा लर्निंग OS शुरू करें',

    // Dashboard
    'dash.welcomeBack': 'वापसी पर स्वागत है,',
    'dash.subtitle': 'आज के लिए आपका व्यक्तिगत लर्निंग कमांड सेंटर यहाँ है।',
    'dash.overallProgress': 'कुल कौशल प्रगति',
    'dash.todaysMissions': 'आज के मिशन',
    'dash.upcomingDeadlines': 'आगामी समय-सीमाएँ',
    'dash.weeklyActivity': 'साप्ताहिक लर्निंग गतिविधि',
    'dash.recommendedSkills': 'अनुशंसित कौशल',
    'dash.achievements': 'उपलब्धियां और बैज',
    'dash.recentActivity': 'हाल की गतिविधि',
    'dash.aiRecommendation': 'AI लर्निंग कोच',
    'dash.xpToNext': 'अगले स्तर के लिए XP',

    // Roadmap
    'roadmap.title': 'AI व्यक्तिगत रोडमैप',
    'roadmap.subtitle': 'अपने करियर लक्ष्य के अनुसार कस्टम, माइलस्टोन-आधारित लर्निंग पाथ बनाएं और ट्रैक करें।',
    'roadmap.generator': 'रोडमैप जनरेटर',
    'roadmap.goalLabel': 'कौशल या करियर लक्ष्य',
    'roadmap.levelLabel': 'वर्तमान कौशल स्तर',
    'roadmap.hoursLabel': 'प्रति सप्ताह घंटे',
    'roadmap.targetDateLabel': 'लक्ष्य पूर्ण होने की तिथि',
    'roadmap.prefLangLabel': 'पसंदीदा सीखने की भाषा',
    'roadmap.learningPrefLabel': 'सीखने की प्राथमिकता',
    'roadmap.generateBtn': 'AI रोडमैप बनाएं',
    'roadmap.timeline': 'इंटरैक्टिव स्किल टाइमलाइन',

    // Quests
    'quests.title': 'क्वेस्ट सिस्टम',
    'quests.subtitle': 'XP कमाने और बैज अनलॉक करने के लिए दैनिक, साप्ताहिक और प्रोजेक्ट क्वेस्ट पूरे करें।',
    'quests.all': 'सभी क्वेस्ट्स',
    'quests.overallProgress': 'क्वेस्ट पूर्णता',

    // Mini-Games
    'games.title': 'इंटरैक्टिव मिनी-गेम्स',
    'games.subtitle': 'खेल-खेल में कोडिंग, लॉजिक और कंप्यूटर साइंस के सिद्धांतों को मजबूत करें।',
    'games.playNow': 'गेम खेलें',
    'games.instructions': 'कैसे खेलें',
    'games.difficulty': 'कठिनाई',
    'games.score': 'स्कोर',

    // Test Center
    'tests.title': 'AI टेस्ट सेंटर',
    'tests.subtitle': 'विषय-आधारित क्विज़, टाइम्ड टेस्ट और मॉक असेसमेंट से अपनी तैयारी जांचें।',
    'tests.startTest': 'टेस्ट शुरू करें',
    'tests.history': 'टेस्ट इतिहास',
    'tests.resultsTitle': 'असेसमेंट परिणाम डैशबोर्ड',
    'tests.reviewIncorrect': 'उत्तर और व्याख्या देखें',
    'tests.topicsImprove': 'सुधार के लिए आवश्यक विषय',
    'tests.nextTasks': 'अनुशंसित अगले कार्य',
    'tests.roadmapAdj': 'सुझाए गए रोडमैप बदलाव',

    // AI Assistant
    'ai.title': 'AI अध्ययन सहायक',
    'ai.subtitle': 'कॉन्सेप्ट समझने, नोट्स बनाने, डिबगिंग, क्विज़ और स्टडी प्लान के लिए आपका स्मार्ट ट्यूटर।',
    'ai.placeholder': 'अपनी चुनी हुई भाषा में कुछ भी पूछें...',
    'ai.send': 'भेजें',
    'ai.thinking': 'SkillBridge AI सोच रहा है...',

    // Skill Galaxy
    'galaxy.title': 'स्किल गैलेक्सी',
    'galaxy.subtitle': 'अपने जुड़े हुए कौशल नक्षत्र का अन्वेषण करें। किसी भी ग्रह पर क्लिक करें।',

    // Projects
    'projects.title': 'प्रोजेक्ट सिम्युलेटर',
    'projects.subtitle': 'चरणबद्ध मार्गदर्शन और AI सहायता के साथ वास्तविक प्रोजेक्ट बनाएं।',
    'projects.submitProject': 'प्रोजेक्ट जमा करें',

    // Portfolio
    'portfolio.title': 'छात्र पोर्टफोलियो',
    'portfolio.subtitle': 'आपके द्वारा सीखे गए कौशल, पूर्ण प्रोजेक्ट और उपलब्धियों का प्रमाणित प्रदर्शन।',
    'portfolio.share': 'शेयर लिंक कॉपी करें',

    // Focus Room
    'focus.title': 'फोकस रूम',
    'focus.subtitle': 'आपके सक्रिय कार्यों से जुड़ा ध्यान-केंद्रित पोमोडोरो टाइमर।',
    'focus.startSession': 'फोकस शुरू करें',
    'focus.pause': 'रोकें',
    'focus.breakReminder': 'ब्रेक रिमाइंडर सक्रिय',

    // Analytics
    'analytics.title': 'लर्निंग एनालिटिक्स',
    'analytics.subtitle': 'आपकी अध्ययन निरंतरता, टेस्ट स्कोर और कौशल प्रगति का विस्तृत विश्लेषण।',

    // Settings
    'settings.title': 'सेटिंग्स और प्राथमिकताएं',
    'settings.subtitle': 'अपनी प्रोफ़ाइल, भाषा, नोटिफिकेशन और डेटा प्रबंधित करें।',
    'settings.profile': 'छात्र प्रोफ़ाइल',
    'settings.preferences': 'लर्निंग और ऐप प्राथमिकताएं',
    'settings.data': 'डेटा प्रबंधन',
    'settings.resetDemo': 'डेमो डेटा रीसेट करें',
  },
};

export function translate(lang: Language, key: string): string {
  return translations[lang]?.[key] ?? translations.en[key] ?? key;
}
