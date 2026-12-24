// Runs before the page is drawn so there is no light flash. Dark is the default.
try { document.documentElement.dataset.theme = localStorage.getItem('aichat-theme') === 'light' ? 'light' : 'dark'; }
catch { document.documentElement.dataset.theme = 'dark'; }
