let isRedirecting = false;

export const handleSessionExpired = () => {
  // Prevent server-side navigation and duplicate redirects.
  if (typeof window === "undefined" || isRedirecting) {
    return;
  }

  isRedirecting = true;

  // Redirect to login when the refresh session expires.
  window.location.replace("/auth/login");
};
