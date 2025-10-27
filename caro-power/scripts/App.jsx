// Main Application Component (FIXED EXIT FLOW)
window.App = function() {
  const { useState, useEffect } = React;
  const { Screens, DefaultConfig, SCORES_KEY, CONFIG_KEY, Modes } = window.CaroConfig;
  
  // ============ STATE MANAGEMENT ============
  const [config, setConfig] = useState(() => {
    const v = localStorage.getItem(CONFIG_KEY);
    return v ? { ...DefaultConfig, ...JSON.parse(v) } : DefaultConfig;
  });

  const [screen, setScreen] = useState(Screens.LOAD);
  
  const [scores, setScores] = useState(() => {
    const s = localStorage.getItem(SCORES_KEY);
    return s ? JSON.parse(s) : { X: 0, O: 0 };
  });

  const [showUsernameModal, setShowUsernameModal] = useState(!config.username);
  const [showWelcomeToast, setShowWelcomeToast] = useState(false);

  // ============ PERSIST CONFIG ============
  useEffect(() => {
    localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
  }, [config]);

  // ============ WELCOME TOAST AUTO-HIDE ============
  useEffect(() => {
    if (showWelcomeToast) {
      const timer = setTimeout(() => setShowWelcomeToast(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [showWelcomeToast]);

  // ============ SCREEN NAVIGATION ============
  const startAI = (lvl) => {
    setScreen({ id: Screens.GAME, mode: Modes.PVE, aiStyle: lvl });
  };
  
  const startQuick = () => {
    setScreen(Screens.MATCH);
  };

  const handleUsernameSubmit = (name) => {
    setConfig({ ...config, username: name });
    setShowUsernameModal(false);
    setShowWelcomeToast(true);
  };

  // ============ SCREEN ROUTER ============
  const renderScreen = () => {
    // Loading Screen
    if (screen === Screens.LOAD) {
      return <window.LoadingScene onDone={() => setScreen(Screens.LOBBY)} />;
    }
    
    // Lobby Screen
    if (screen === Screens.LOBBY) {
      return <window.LobbyScene 
        config={config} 
        scores={scores} 
        onPlayAI={startAI} 
        onQuickMatch={startQuick} 
        onSettings={() => setScreen({ id: Screens.SETTINGS, from: Screens.LOBBY })} 
      />;
    }
    
    // Matchmaking Screen
    if (screen === Screens.MATCH) {
      return <window.MatchmakingScene 
        onCancel={() => setScreen(Screens.LOBBY)} 
        onMatched={(opp) => setScreen({ id: Screens.GAME, mode: Modes.LOCAL, opponent: opp })} 
      />;
    }
    
    // Game Screen
    if (typeof screen === 'object' && screen.id === Screens.GAME) {
      return <window.GameScene 
        config={config} 
        onConfigChange={setConfig}
        mode={screen.mode} 
        aiStyle={screen.aiStyle || 'Normal'} 
        onExit={() => {
          console.log('🔄 Exiting game, returning to Lobby...');
          setScreen(Screens.LOBBY);
        }}
        onFinish={(w) => {
          console.log(`🎉 Player ${w} wins!`);
          setScores(prev => {
            const updated = { ...prev, [w]: prev[w] + 1 };
            localStorage.setItem(SCORES_KEY, JSON.stringify(updated));
            return updated;
          });
        }} 
      />;
    }
    
    // Settings Screen
    if (typeof screen === 'object' && screen.id === Screens.SETTINGS) {
      return <window.SettingsScene 
        config={config} 
        onChange={setConfig} 
        onBack={() => {
          console.log('⬅️ Returning from Settings...');
          setScreen(screen.from || Screens.LOBBY);
        }} 
      />;
    }
    
    // Fallback to Lobby
    console.warn('⚠️ Unknown screen state, returning to Lobby');
    return <window.LobbyScene 
      config={config} 
      scores={scores} 
      onPlayAI={startAI} 
      onQuickMatch={startQuick} 
      onSettings={() => setScreen({ id: Screens.SETTINGS, from: Screens.LOBBY })} 
    />;
  };

  // ============ RENDER ============
  return (
    <React.Fragment>
      {renderScreen()}
      {showUsernameModal && <window.UsernameModal onSubmit={handleUsernameSubmit} />}
      {showWelcomeToast && <window.WelcomeToast username={config.username} />}
    </React.Fragment>
  );
};

// ============ INITIALIZE APPLICATION ============
(function() {
  console.log('🎮 Initializing Caro Power 3D...');
  const root = ReactDOM.createRoot(document.getElementById('root'));
  root.render(<window.App />);
  console.log('✅ App mounted successfully!');
})();