// Disney+ Search Autofocus Extension
// Automatically focuses the search input when the search page loads

(function () {
  "use strict";

  // Function to focus the search input
  function focusSearchInput() {
    const searchInput = document.querySelector("#searchInput");

    if (searchInput) {
      searchInput.focus();
      console.log("Disney+ search input auto-focused");
      return true;
    }

    return false;
  }

  // Function to wait for the search input to appear in the DOM
  function waitForSearchInput() {
    // Try to focus immediately
    if (focusSearchInput()) {
      return;
    }

    // If not found, set up a MutationObserver to watch for it
    const observer = new MutationObserver((mutations, obs) => {
      if (focusSearchInput()) {
        obs.disconnect();
      }
    });

    // Start observing the document for changes
    observer.observe(document.body, {
      childList: true,
      subtree: true,
    });

    // Set a timeout to stop observing after 5 seconds
    setTimeout(() => {
      observer.disconnect();
      console.log("Disney+ search input not found after 5 seconds");
    }, 5000);
  }

  // Check if we're on the search page
  if (window.location.pathname.includes("/browse/search")) {
    // Wait for the page to be fully loaded
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", waitForSearchInput);
    } else {
      waitForSearchInput();
    }
  }

  // Also listen for navigation changes (for single-page app navigation)
  let lastUrl = location.href;
  new MutationObserver(() => {
    const currentUrl = location.href;
    if (currentUrl !== lastUrl) {
      lastUrl = currentUrl;
      if (window.location.pathname.includes("/browse/search")) {
        waitForSearchInput();
      }
    }
  }).observe(document, { subtree: true, childList: true });
})();
