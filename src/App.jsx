import React, { useEffect, useState } from 'react';
import { SwimAppProvider, useSwimApp } from './context/SwimAppContext';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import MemberPortal from './components/portals/MemberPortal';
import CoachPortal from './components/portals/CoachPortal';
import StaffPortal from './components/portals/StaffPortal';
import OwnerPortal from './components/portals/OwnerPortal';

function SwimAppRouter() {
  const { currentUser, packages, quickLogin } = useSwimApp();
  const [screen, setScreen] = useState(() => (currentUser ? 'portal' : 'landing'));
  const [pendingPackageId, setPendingPackageId] = useState(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [screen, currentUser?.role]);

  const handleOpenLogin = () => {
    setScreen(currentUser ? 'portal' : 'login');
  };

  const handleSelectPackage = (packageId) => {
    setPendingPackageId(packageId);
    if (currentUser?.role === 'member') {
      setScreen('portal');
      return;
    }
    setScreen('login');
  };

  const handleQuickDemoRole = (role) => {
    quickLogin(role);
    setScreen('portal');
  };

  const handleLoginSuccess = () => {
    setScreen('portal');
  };

  if (screen === 'landing') {
    return (
      <LandingPage
        onOpenLogin={handleOpenLogin}
        onSelectPackageForMember={handleSelectPackage}
        onQuickDemoRole={handleQuickDemoRole}
      />
    );
  }

  if (screen === 'login' || !currentUser) {
    const pendingPkg = packages.find((p) => p.id === pendingPackageId);
    return (
      <LoginPage
        onBackHome={() => setScreen('landing')}
        pendingPackageName={pendingPkg?.name || ''}
        onLoginSuccess={handleLoginSuccess}
      />
    );
  }

  if (currentUser.role === 'member') {
    return (
      <MemberPortal
        onBackHome={() => setScreen('landing')}
        initialPackageId={pendingPackageId}
        onClearPendingPackage={() => setPendingPackageId(null)}
      />
    );
  }

  if (currentUser.role === 'coach') {
    return <CoachPortal onBackHome={() => setScreen('landing')} />;
  }

  if (currentUser.role === 'staf') {
    return <StaffPortal onBackHome={() => setScreen('landing')} />;
  }

  return <OwnerPortal onBackHome={() => setScreen('landing')} />;
}

export default function App() {
  return (
    <SwimAppProvider>
      <SwimAppRouter />
    </SwimAppProvider>
  );
}
