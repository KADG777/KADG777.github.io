window.addEventListener('pagehide', () => {
  // A page restored from the browser's back-forward cache should also start paused.
  for (const playlist of document.querySelectorAll('meting-js')) {
    playlist.aplayer?.pause();
  }
});
