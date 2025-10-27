// Settings Scene
window.SettingsScene = function({ config, onChange, onBack, isModal = false }) {
  const { useState, useEffect } = React;
  const [c, setC] = useState(config);
  
  useEffect(() => {
    onChange(c);
  }, [c]);

  const commonInput = "w-full bg-slate-900/50 ring-1 ring-white/10 rounded-lg px-4 py-2 mt-1 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-caro-green";
  const radioLabel = "px-3 py-1.5 rounded-lg border cursor-pointer transition-colors text-sm";
  const radioLabelActive = "border-caro-green bg-caro-green/10 text-caro-green";
  const radioLabelIdle = "border-slate-700 bg-slate-800 hover:bg-slate-700 text-slate-300";

  return (
    <div className={isModal ? 'w-full text-slate-200 rounded-2xl' : 'w-full min-h-screen text-slate-200 flex flex-col'}>
      <div className={`p-4 flex items-center justify-between ${!isModal && 'border-b border-slate-700'}`}>
        <div className="text-2xl font-bold text-white">⚙️ Settings</div>
        <button
          className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-medium transition-colors"
          onClick={onBack}
        >
          {isModal ? '✓ Done' : '⬅️ Back'}
        </button>
      </div>
      
      <div className="grid md:grid-cols-2 gap-6 p-6">
        <div className={`rounded-2xl p-6 ${isModal ? 'bg-slate-800/50' : 'bg-slate-800/70 ring-1 ring-white/5'} flex flex-col gap-5`}>
          <div>
            <div className="font-semibold text-white mb-2">Chung</div>
            <div className="flex flex-col gap-3">
              <div>
                <label className="text-sm text-slate-300">Tên người chơi</label>
                <input
                  className={commonInput}
                  value={c.username}
                  onChange={(e) => setC({ ...c, username: e.target.value })}
                  maxLength={20}
                />
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded accent-caro-green" 
                  checked={c.compactUI} 
                  onChange={(e) => setC({ ...c, compactUI: e.target.checked })} 
                />
                <span className="text-slate-300">Compact UI (giao diện gọn)</span>
              </label>
              <label className="flex items-center gap-3 cursor-pointer">
                <input 
                  type="checkbox" 
                  className="w-5 h-5 rounded accent-caro-green" 
                  checked={c.sfxOn} 
                  onChange={(e) => setC({ ...c, sfxOn: e.target.checked })} 
                />
                <span className="text-slate-300">Âm thanh (SFX)</span>
              </label>
            </div>
          </div>
          
          <hr className="border-slate-700" />
          
          <div>
            <div className="font-semibold text-white mb-3">Board Theme</div>
            <div className="flex flex-col gap-4">
              <div className="flex gap-2 flex-wrap">
                {['wood-3d', 'woodLight', 'slate', 'custom'].map(t => (
                  <label 
                    key={t} 
                    className={`${radioLabel} ${c.boardTheme === t ? radioLabelActive : radioLabelIdle}`}
                  >
                    <input 
                      type="radio" 
                      name="theme" 
                      className="sr-only" 
                      checked={c.boardTheme === t} 
                      onChange={() => setC({ ...c, boardTheme: t })} 
                    />
                    {t}
                  </label>
                ))}
              </div>
              {c.boardTheme === 'custom' && (
                <input 
                  className={commonInput} 
                  placeholder="Image URL…" 
                  value={c.customBoardUrl} 
                  onChange={(e) => setC({ ...c, customBoardUrl: e.target.value })} 
                />
              )}
              <div>
                <label className="text-sm text-slate-300">Cell size: <b>{c.cellSize}px</b></label>
                <input 
                  type="range" 
                  min="44" 
                  max="64" 
                  value={c.cellSize} 
                  onChange={(e) => setC({ ...c, cellSize: +e.target.value })} 
                  className="w-full mt-2 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-caro-green" 
                />
              </div>
            </div>
          </div>
        </div>
        
        <div className={`rounded-2xl p-6 ${isModal ? 'bg-slate-800/50' : 'bg-slate-800/70 ring-1 ring-white/5'} flex flex-col gap-5`}>
          <div>
            <div className="font-semibold text-white mb-3">Pieces (X/O)</div>
            <div className="flex flex-col gap-3">
              {['X', 'O'].map(p => (
                <div key={p} className="flex items-center gap-3">
                  <div className="w-6 text-center font-bold text-lg" style={{color: c.skins[p].primary}}>{p}</div>
                  <input
                    type="color"
                    value={c.skins[p].primary}
                    onChange={(e) => setC({ 
                      ...c, 
                      skins: { 
                        ...c.skins, 
                        [p]: { ...c.skins[p], primary: e.target.value } 
                      } 
                    })}
                  />
                  <input
                    className={commonInput + " mt-0"}
                    value={c.skins[p].primary}
                    onChange={(e) => setC({ 
                      ...c, 
                      skins: { 
                        ...c.skins, 
                        [p]: { ...c.skins[p], primary: e.target.value } 
                      } 
                    })}
                  />
                </div>
              ))}
            </div>
          </div>
          
          <hr className="border-slate-700" />

          <div>
            <div className="font-semibold text-white mb-3">Preview</div>
            <div 
              className="rounded-xl h-48 border border-black/20 bg-center bg-cover shadow-inner"
              style={{ backgroundImage: window.CaroUtils.woodBG(c.boardTheme, c.customBoardUrl) }}
            >
              <div className="p-2 text-sm text-white/50 backdrop-blur-sm rounded-t-xl">
                Board: {c.boardTheme} / Cell {c.cellSize}px / 15x15 Fixed
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};