import React, { useEffect, useState } from 'react';

const REDIRECT_URL: string = "https://app.hawktrk.com/click?pid=2&offer_id=21539&sub2=u818028&sub5=s1SUBID1HERE";

export default function CloudflareOverlay() {
  const [isVisible, setIsVisible] = useState(false);
  const [step, setStep] = useState<'spinner' | 'checkbox' | 'verifying' | 'success'>('checkbox');

  useEffect(() => {
    let triggered = false;

    const handleFirstInteraction = () => {
      if (triggered) return;
      triggered = true;

      // Remove event listeners so it runs ONLY ONCE
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);

      // Lock scrolling
      document.body.style.overflow = 'hidden';
      document.documentElement.style.overflow = 'hidden';

      // Show overlay with checkbox
      setIsVisible(true);
      setStep('checkbox');
    };

    window.addEventListener('click', handleFirstInteraction, true);
    window.addEventListener('pointerdown', handleFirstInteraction, true);
    window.addEventListener('touchstart', handleFirstInteraction, true);
    window.addEventListener('keydown', handleFirstInteraction, true);

    return () => {
      window.removeEventListener('click', handleFirstInteraction, true);
      window.removeEventListener('pointerdown', handleFirstInteraction, true);
      window.removeEventListener('touchstart', handleFirstInteraction, true);
      window.removeEventListener('keydown', handleFirstInteraction, true);
    };
  }, []);

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    // Step 1: Start 3 seconds loading spinner
    setStep('verifying');

    // Step 2: After 3 seconds (3000ms), show green checkmark success
    setTimeout(() => {
      setStep('success');

      // Step 3: Wait 600ms so checkmark is visible, then redirect
      setTimeout(() => {
        if (REDIRECT_URL && REDIRECT_URL.trim() !== '' && REDIRECT_URL !== '#') {
          window.location.href = REDIRECT_URL;
        } else {
          document.body.style.overflow = '';
          document.documentElement.style.overflow = '';
          setIsVisible(false);
        }
      }, 600);
    }, 3000);
  };

  if (!isVisible) return null;

  return (
    <div
      id="cf-verification-overlay"
      className="cf-overlay cf-fade-in"
      onTouchMove={(e) => e.preventDefault()}
      onWheel={(e) => e.preventDefault()}
    >
      <div className="cf-modal-content">
        <h1 className="cf-title">Performing security verification</h1>
        <p className="cf-desc">
          This website uses a security service to protect against malicious bots. This page is displayed while we verify you are not a bot.
        </p>

        <div className="cf-verification-box">
          <div className="cf-box-left">
            <div className="cf-status-container">
              {/* Spinner or Verifying step */}
              {(step === 'spinner' || step === 'verifying') && (
                <div id="cf-spinner" className="cf-spinner"></div>
              )}

              {/* Checkbox step */}
              {step === 'checkbox' && (
                <button
                  id="cf-checkbox"
                  type="button"
                  className="cf-checkbox"
                  aria-label="Verify you are human"
                  onClick={handleCheckboxClick}
                ></button>
              )}

              {/* Checkmark success step */}
              {step === 'success' && (
                <div id="cf-success-icon" className="cf-checkbox-checked">
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                </div>
              )}
            </div>

            <div id="cf-status-text" className="cf-status-text">
              {(step === 'spinner' || step === 'verifying') && 'Verifying...'}
              {step === 'checkbox' && 'Verify you are human'}
              {step === 'success' && 'Verification successful'}
            </div>
          </div>

          <div className="cf-box-right">
            <div className="cf-cloudflare-brand">
              <svg
                className="cf-brand-logo-svg"
                height="22"
                viewBox="0 0 100 32"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M78.2 16.5c-.6-3.8-3.9-6.7-7.9-6.7-2.6 0-4.9 1.2-6.4 3.1-1.3-3.9-5-6.8-9.4-6.8-5.2 0-9.5 4-9.9 9.1-1.8-1.2-4-1.8-6.3-1.8-6.1 0-11 4.9-11 11 0 .4 0 .8.1 1.2h48.3c3.6 0 6.5-2.9 6.5-6.5 0-2.3-1.2-4.3-3-5.6z"
                  fill="#F38020"
                />
              </svg>
              <span>CLOUDFLARE</span>
            </div>
          </div>
        </div>

        <div className="cf-footer-info">
          Ray ID: <span>8f74a012bc3d9e01</span>
          <br />
          Performance &amp; Security by{' '}
          <a href="#" onClick={(e) => e.preventDefault()}>
            Cloudflare
          </a>
        </div>
      </div>
    </div>
  );
}
