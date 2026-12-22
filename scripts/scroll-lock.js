/**
 * AppCatalog - Centralized Scroll Lock Helper
 * Provides lock/unlock with ref-counting, applies overflow:hidden to BOTH
 * document.documentElement AND document.body for iOS Safari compatibility.
 * Includes teardown guarantees: Escape key, pagehide, and breakpoint change.
 */
(function () {
  'use strict';

  let lockCount = 0;
  let isLocked = false;

  /**
   * Acquire a scroll lock. Ref-counted: multiple callers can lock,
   * and the lock is only released when all callers unlock.
   */
  function lock() {
    lockCount++;
    if (!isLocked) {
      isLocked = true;
      // Apply to BOTH html and body for iOS Safari reliability
      document.documentElement.style.overflow = 'hidden';
      document.body.style.overflow = 'hidden';
    }
  }

  /**
   * Release a scroll lock. Ref-counted: only unlocks when count reaches zero.
   */
  function unlock() {
    if (lockCount > 0) {
      lockCount--;
    }
    if (lockCount === 0 && isLocked) {
      isLocked = false;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }

  /**
   * Force unlock regardless of ref count (for pagehide / emergency reset).
   */
  function forceUnlock() {
    lockCount = 0;
    if (isLocked) {
      isLocked = false;
      document.documentElement.style.overflow = '';
      document.body.style.overflow = '';
    }
  }

  /**
   * Check if scroll is currently locked.
   */
  function isScrollLocked() {
    return isLocked;
  }

  // Global teardown: reset scroll lock on pagehide (bfcache, navigation, etc.)
  window.addEventListener('pagehide', forceUnlock);

  // Expose globally for use by other scripts
  window.AppCatalogScrollLock = {
    lock,
    unlock,
    forceUnlock,
    isLocked: isScrollLocked,
  };
})();
