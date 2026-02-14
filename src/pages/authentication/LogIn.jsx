import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import '../../style/login.css';

const LogIn = () => {
  const [isGoogleLoaded, setIsGoogleLoaded] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { login } = useAppContext();

  const CLIENT_ID = import.meta.env?.VITE_GOOGLE_CLIENT_ID ||
    (typeof process !== 'undefined' && process.env?.REACT_APP_GOOGLE_CLIENT_ID) ||
    '605253470313-vj3sb12g5ok27o6dt8i9td0vj4vpo6l1.apps.googleusercontent.com';

  useEffect(() => {
    const loadGoogleScript = () => {
      if (window.google) {
        initializeGoogleSignIn();
        return;
      }

      const script = document.createElement('script');
      script.src = 'https://accounts.google.com/gsi/client';
      script.async = true;
      script.defer = true;
      script.onload = () => {
        console.log('Google script loaded successfully');
        initializeGoogleSignIn();
      };
      script.onerror = () => {
        console.error('Failed to load Google script');
        setError('Failed to load Google Sign-In. Please refresh the page and try again.');
      };
      document.body.appendChild(script);
    };

    const initializeGoogleSignIn = () => {
      try {
        if (window.google && window.google.accounts) {
          window.google.accounts.id.initialize({
            client_id: CLIENT_ID,
            callback: handleCredentialResponse,
            auto_select: false,
            cancel_on_tap_outside: true,
            use_fedcm_for_prompt: false,
            ux_mode: 'popup'
          });

          console.log('Google Sign-In initialized successfully');
          setIsGoogleLoaded(true);
          setError('');
        } else {
          console.error('Google accounts object not available');
          setTimeout(initializeGoogleSignIn, 1000);
        }
      } catch (initError) {
        console.error('Error initializing Google Sign-In:', initError);
        setError('Error initializing Google Sign-In. Please refresh the page.');
      }
    };

    loadGoogleScript();

    return () => {
      const existingScript = document.querySelector('script[src="https://accounts.google.com/gsi/client"]');
      if (existingScript) {
        existingScript.remove();
      }
    };
  }, [CLIENT_ID]);

  const handleCredentialResponse = async (response) => {
    try {
      console.log('Received Google credential response');
      setIsGoogleLoading(false);
      setError('');

      if (!response.credential) {
        throw new Error('No credential received from Google');
      }

      const base64Url = response.credential.split('.')[1];
      const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
      const jsonPayload = decodeURIComponent(
        atob(base64)
          .split('')
          .map((char) => '%' + ('00' + char.charCodeAt(0).toString(16)).slice(-2))
          .join('')
      );

      const decoded = JSON.parse(jsonPayload);

      console.log('Google login successful:', {
        name: decoded.name,
        email: decoded.email,
        picture: decoded.picture,
        sub: decoded.sub,
      });

      if (!decoded.email || !decoded.name || !decoded.sub) {
        throw new Error('Missing required user information from Google');
      }

      const res = await fetch(`${import.meta.env.VITE_BASE_URL}/api/users/auth/google`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(decoded),
      });

      if (!res.ok) {
        throw new Error('Failed to save user data to the backend');
      }

      const { user } = await res.json();
      const googlePicture = decoded.picture || '';
      const userData = {
        ...user,
        picture: googlePicture || user.profile_picture || user.profilePicture || user.picture || '',
        profile_picture: user.profile_picture || user.profilePicture || googlePicture || '',
        google_picture: googlePicture,
      };

      login(userData);
      console.log('Login successful, redirecting...');
      navigate('/');
    } catch (loginError) {
      console.error('Error processing Google login:', loginError);
      setIsGoogleLoading(false);
      setError(`Login failed: ${loginError.message}. Please try again.`);
    }
  };

  const handleGoogleLogin = () => {
    if (!isGoogleLoaded || !window.google) {
      setError('Google Sign-In is still loading. Please wait and try again.');
      return;
    }

    try {
      setIsGoogleLoading(true);
      setError('');
      console.log('Initiating Google Sign-In...');

      window.google.accounts.id.prompt((notification) => {
        console.log('Prompt notification:', notification);

        if (notification.isNotDisplayed() || notification.isSkippedMoment()) {
          console.log('Prompt not displayed, trying popup method');
          handlePopupSignIn();
        }

        if (notification.isNotDisplayed() && notification.getNotDisplayedReason() === 'opt_out_or_no_session') {
          setIsGoogleLoading(false);
        }
      });
    } catch (promptError) {
      console.error('Google Sign-In error:', promptError);
      setIsGoogleLoading(false);
      setError('Failed to initiate Google Sign-In. Please try again.');
    }
  };

  const handlePopupSignIn = () => {
    try {
      const tempContainer = document.createElement('div');
      tempContainer.className = 'login-google-temp-container';
      document.body.appendChild(tempContainer);

      window.google.accounts.id.renderButton(tempContainer, {
        theme: 'outline',
        size: 'large',
        text: 'signin_with',
        shape: 'rectangular',
        logo_alignment: 'left'
      });

      setTimeout(() => {
        const googleButton = tempContainer.querySelector('div[role="button"]');
        if (googleButton) {
          googleButton.click();
        } else {
          setIsGoogleLoading(false);
          setError('Unable to initiate Google Sign-In. Please try again.');
        }
        document.body.removeChild(tempContainer);
      }, 100);
    } catch (popupError) {
      console.error('Error with popup sign-in:', popupError);
      setIsGoogleLoading(false);
      setError('Failed to open Google Sign-In popup. Please try again.');
    }
  };

  const isGoogleReady = isGoogleLoaded && !isGoogleLoading;
  const googleButtonClassName = isGoogleReady
    ? 'login-google-button'
    : 'login-google-button login-google-button-disabled';

  return (
    <div className="login-page">
      <div className="login-card">
        <div className="login-card-body">
          <div className="login-title-block">
            <h2 className="login-title">Welcome Back</h2>
            <p className="login-subtitle">Sign in to your account using Google</p>
          </div>

          {error && <div className="login-error">{error}</div>}

          <button
            type="button"
            className={googleButtonClassName}
            onClick={handleGoogleLogin}
            disabled={!isGoogleReady}
          >
            <svg className="login-google-icon" width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="white"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="white"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="white"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="white"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            {isGoogleLoading ? (
              <>
                <span className="custom-spinner custom-spinner-sm" aria-hidden="true"></span>
                Signing in...
              </>
            ) : isGoogleLoaded ? (
              'Continue with Google'
            ) : (
              'Loading Google Sign-In...'
            )}
          </button>

          {!isGoogleLoaded && !error && (
            <div className="login-loader-block">
              <span className="custom-spinner custom-spinner-sm" aria-hidden="true"></span>
              <p className="login-loader-text">Initializing Google Sign-In...</p>
            </div>
          )}

          <div className="login-link-block login-link-block-large">
            <Link to="/forgot-password" className="login-link">Need help signing in?</Link>
          </div>

          <div className="login-link-block">
            <span className="login-muted-text">Don&apos;t have an account? </span>
            <Link to="/signup" className="login-link">Sign up</Link>
          </div>

          <div className="login-terms-block">
            <p className="login-terms-text">
              By signing in, you agree to our{' '}
              <Link to="/terms" className="login-link">Terms</Link>
              {' '}and{' '}
              <Link to="/privacy" className="login-link">Privacy Policy</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LogIn;
