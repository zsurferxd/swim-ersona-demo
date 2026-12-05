import React, { useEffect } from 'react';
import { SwimAppProvider, useSwimApp } from './context/SwimAppContext';
import { useAppHistory } from './hooks/useAppHistory';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import MemberPortal from './components/portals/MemberPortal';
import CoachPortal from './components/portals/CoachPortal';
import StaffPortal from './components/portals/StaffPortal';
import OwnerPortal from './components/portals/OwnerPortal';

function SwimAppRouter() {
  const { currentUser, quickLogin } = useSwimApp();
  const { pathname, search, navigate } = useAppHistory();

  const isDashboard = pathname === '/dashboard' || pathname.startsWith('/dashboard/');
  const isLogin = pathname === '/login';

  useEffect(() => {
    if (isDashboard && !currentUser) {
      navigate('/login', { replace: true });
      return;
    }
    if (isLogin && currentUser) {
      navigate('/dashboard', { replace: true });
    }
  }, [isDashboard, isLogin, currentUser, navigate]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, search, currentUser?.role]);

  const handleOpenLogin = () => {
    navigate(currentUser ? '/dashboard' : '/login');
  };

  const handleQuickDemoRole = (role) => {
    quickLogin(role);
    navigate('/dashboard');
  };

  const handleLoginSuccess = () => {
    navigate('/dashboard', { replace: true });
  };

  const handleBackHome = () => {
    navigate('/');
  };

  if (isLogin || (isDashboard && !currentUser)) {
    return (
      <LoginPage
        onBackHome={handleBackHome}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (isDashboard && currentUser) {
    if (currentUser.role === 'member') {
      return <MemberPortal onBackHome={handleBackHome} />;
    }

    if (currentUser.role === 'coach') {
      return <CoachPortal onBackHome={handleBackHome} />;
    }

    if (currentUser.role === 'staf') {
      return <StaffPortal onBackHome={handleBackHome} />;
    }

    return <OwnerPortal onBackHome={handleBackHome} />;
  }

  return (
    <LandingPage
      onOpenLogin={handleOpenLogin}
      onQuickDemoRole={handleQuickDemoRole}
    />
  );
}

export default function App() {
  return (
    <SwimAppProvider>
      <SwimAppRouter />
    </SwimAppProvider>
  );
}
