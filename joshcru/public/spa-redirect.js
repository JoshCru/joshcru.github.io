// GitHub Pages redirect, part 2 (part 1 is public/404.html).
// When someone opens a page GitHub doesn't have a file for, 404.html sends them to
// /?/the/path. This puts the real path back in the address bar before the app starts,
// so the app's router shows the right page. It lives in its own file (not inline in
// index.html) so the Content Security Policy can block every inline script.
(function(l) {
  if (l.search[1] === '/' ) {
    var decoded = l.search.slice(1).split('&').map(function(s) {
      return s.replace(/~and~/g, '&')
    }).join('?');
    window.history.replaceState(null, null,
        l.pathname.slice(0, -1) + decoded + l.hash
    );
  }
}(window.location))
