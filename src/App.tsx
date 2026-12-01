import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { LoginPage } from './components/auth/LoginPage';
import { Sidebar } from './components/layout/Sidebar';
import { Navbar } from './components/layout/Navbar';
import { CelebrationToast } from './components/layout/CelebrationToast';
import { FloatingAssistant } from './components/layout/FloatingAssistant';
import { DashboardPage } from './pages/DashboardPage';
import { RoadmapPage } from './pages/RoadmapPage';
import { QuestsPage } from './pages/QuestsPage';
import { MiniGamesPage } from './pages/MiniGamesPage';
import { TestCenterPage } from './pages/TestCenterPage';
import { AIAssistantPage } from './pages/AIAssistantPage';
import { SkillGalaxyPage } from './pages/SkillGalaxyPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { FocusRoomPage } from './pages/FocusRoomPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { SettingsPage } from './pages/SettingsPage';

const AppShell: React.FC = () => {
  const { user, activeSection } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  if (!user) {
    return (
      <>
        <LoginPage />
        <CelebrationToast />
      </>
    );
  }

  const renderPage = () => {
    switch (activeSection) {
      case 'dashboard':
        return <DashboardPage />;
      case 'roadmap':
        return <RoadmapPage />;
      case 'quests':
        return <QuestsPage />;
      case 'games':
        return <MiniGamesPage />;
      case 'tests':
        return <TestCenterPage />;
      case 'assistant':
        return <AIAssistantPage />;
      case 'galaxy':
        return <SkillGalaxyPage />;
      case 'projects':
        return <ProjectsPage />;
      case 'portfolio':
        return <PortfolioPage />;
      case 'focus':
        return <FocusRoomPage />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'settings':
        return <SettingsPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#070B14] text-slate-100 flex">
      <Sidebar mobileOpen={mobileOpen} onCloseMobile={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar onOpenMobileMenu={() => setMobileOpen(true)} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{renderPage()}</main>
      </div>
      <FloatingAssistant />
      <CelebrationToast />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppShell />
    </AppProvider>
  );
}

export default App;
