
 //Reflection:
  State was managed by tracking two variables in script.js: `isMenuOpen` for the sidebar
  visibility and `activeLink` for the currently highlighted navigation item. Clicking the
  hamburger toggles the first, and clicking any link updates the second while also
  toggling the sidebar closed.

  Asynchronous behavior appears when a link is clicked: the page shows "Loading page..."
  immediately, then uses setTimeout with a 2seconds delay to change the message to
  "Page Loaded!" demonstrating the event loop and callbacks.

  Event bubbling is demonstrated by placing click listeners on both the links and the
  parent container. Clicking a link triggers its own listener first and then bubbles up,
  causing the container listener to execute as well.
