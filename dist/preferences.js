const preferences = {
  read(key) {
    try { return localStorage.getItem('axioma.' + key); }
    catch { return null; }
  },
  write(key, value) {
    try { localStorage.setItem('axioma.' + key, value); }
    catch { /* The interface still works when storage is disabled. */ }
  }
};
document.documentElement.dataset.theme = preferences.read('theme') === 'light' ? 'light' : 'dark';
document.documentElement.dataset.large = preferences.read('large') === 'true';
document.documentElement.dataset.contrast = preferences.read('contrast') === 'true';
