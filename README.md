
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
<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/68b94de0-2be9-4140-afb9-720dcc314ae7" />
<img width="506" height="371" alt="image" src="https://github.com/user-attachments/assets/60ca45ab-40c3-4080-9fe2-75d90cebd0d5" />

