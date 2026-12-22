// The Android app is these same files inside a Capacitor shell (the wrapper project is kept outside this repository).
// Everything the shell needs differently from a browser is here; on the web NATIVE is false and nothing below runs.
const cap = window.Capacitor;
export const NATIVE = !!(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform());
const P = NATIVE ? cap.Plugins : {};
const quiet = (fn) => { try { const r = fn(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* a missing plugin must never break the app */ } };

export const Native = {
  // A file for the parent to keep or send on (a backup, a family voice). A web view cannot download a file,
  // so the app writes it to its cache and hands it to Android's share sheet. Nothing is sent anywhere by the app itself.
  async saveFile(name, text) {
    const w = await P.Filesystem.writeFile({ path: name, data: text, directory: 'CACHE', encoding: 'utf8' });
    try { await P.Share.share({ files: [w.uri], title: 'قصص' }); } catch (e) { /* the parent closed the sheet */ }
  },
  // The screen stays on while a story is open (the browser's own wake lock is not available in a web view).
  awake(on) { if (NATIVE) quiet(() => (on ? P.KeepAwake.keepAwake() : P.KeepAwake.allowSleep())); },
  // The system bars take the colour of the day or night theme, with icons that can be read on it.
  // (Two frames later, so the bars change together with the page's first painted frame, not before it.)
  bars(night) {
    if (!NATIVE) return;
    requestAnimationFrame(() => requestAnimationFrame(() => {
      quiet(() => P.SystemBars.setStyle({ style: night ? 'DARK' : 'LIGHT' }));
      quiet(() => P.Shell.setBackground({ color: night ? '#0d1322' : '#f6efe2' }));
    }));
  },
  // Android's back button: `step` returns false when there is nowhere further back to go, and the app steps aside.
  onBack(step) { if (NATIVE) quiet(() => P.App.addListener('backButton', () => { if (step() === false) quiet(() => P.App.minimizeApp()); })); },
};
