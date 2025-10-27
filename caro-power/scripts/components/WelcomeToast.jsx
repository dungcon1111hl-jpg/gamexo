// Welcome Toast Component
window.WelcomeToast = function({ username }) {
  return (
    <div className="welcome-toast">
      Chào mừng, <b>{username}</b>! 🎮
    </div>
  );
};