// Configuration Constants
window.CaroConfig = {
  Screens: { LOAD: 'load', LOBBY: 'lobby', MATCH: 'match', GAME: 'game', SETTINGS: 'settings' },
  
  BOARD_SIZE: 15,
  BOARD_START: { minX: 0, maxX: 14, minY: 0, maxY: 14 },
  
  CELL_SIZE_DEFAULT: 56,
  TURN_SECONDS_DEFAULT: 30,
  ZOOM_MIN: 0.5,
  ZOOM_MAX: 2.6,
  
  SCORES_KEY: 'caro_scores',
  CONFIG_KEY: 'caro_config_v7',

  Skills: { ERASE: 'erase', DOUBLE: 'double', LOCK: 'lock', CONVERT: 'convert', MOVE: 'move' },
  SKILL_LIST: ['erase', 'double', 'lock', 'convert', 'move'],
  
  Modes: { 
    PVE: 'PvE (vs AI)', 
    LOCAL: 'Local PvP', 
    ONLINE: 'Online PvP (stub)', 
    FRIENDS: 'Play with Friends (stub)' 
  },
  
  AIStyles: { EASY: 'Easy', NORMAL: 'Normal', HARD: 'Hard' },

  DefaultConfig: {
    username: '',
    boardTheme: 'wood-3d',
    customBoardUrl: '',
    cellSize: 56,
    compactUI: false,
    sfxOn: true,
    skins: {
      X: { label: 'Blue X', primary: '#2f7df4' },
      O: { label: 'Orange O', primary: '#ff8a3c' },
    },
  },

  DIRS: [[1, 0], [0, 1], [1, 1], [1, -1]]
};