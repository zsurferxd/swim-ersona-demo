import React, { useEffect, useState } from 'react';
import { SwimAppProvider, useSwimApp } from './context/SwimAppContext';
import { useAppHistory } from './hooks/useAppHistory';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import MemberPortal from './components/portals/MemberPortal';
import CoachPortal from './components/portals/CoachPortal';
import StaffPortal from './components/portals/StaffPortal';
import OwnerPortal from './components/portals/OwnerPortal';

function SwimAppRouter() {
  const { currentUser, packages, quickLogin } = useSwimApp();
  const { pathname, search, navigate } = useAppHistory();
  const [pendingPackageId, setPendingPackageId] = useState(null);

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

  const handleSelectPackage = (packageId) => {
    setPendingPackageId(packageId);
    if (currentUser?.role === 'member') {
      navigate('/dashboard');
      return;
    }
    navigate('/login');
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
    const pendingPkg = packages.find((p) => p.id === pendingPackageId);
    return (
      <LoginPage
        onBackHome={handleBackHome}
        pendingPackageName={pendingPkg?.name || ''}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (isDashboard && currentUser) {
    if (currentUser.role === 'member') {
      return (
        <MemberPortal
          onBackHome={handleBackHome}
          initialPackageId={pendingPackageId}
          onClearPendingPackage={() => setPendingPackageId(null)}
        />
      );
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
      onSelectPackageForMember={handleSelectPackage}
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
