import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';

export default function AuthLayout() {
  const location = useLocation();
  const isLogin = location.pathname === '/login';

  return (
    <div className="auth-shell">
      {/* Left panel — branding */}
      <div className="auth-panel-left">
        <div className="auth-panel-left-inner">
          <div className="auth-brand">
            <div className="auth-brand-logo">TP</div>
            <span className="auth-brand-name">TechnoPixar</span>
          </div>

          <div className="auth-hero">
            <h2 className="auth-hero-title">
              Build faster.<br />
              Ship smarter.<br />
              <span className="auth-hero-accent">Grow boldly.</span>
            </h2>
            <p className="auth-hero-desc">
              The platform that brings your ideas to life — from prototype to production.
            </p>
          </div>

          <div className="auth-panel-decorations">
            <div className="auth-deco auth-deco-1" />
            <div className="auth-deco auth-deco-2" />
            <div className="auth-deco auth-deco-3" />
          </div>

          <div className="auth-testimonial">
            <div className="auth-testimonial-dots">
              <span className="dot dot-active" />
              <span className="dot" />
              <span className="dot" />
            </div>
            <p className="auth-testimonial-text">
              "Switched from three tools to just TechnoPixar. Best decision we made this year."
            </p>
            <div className="auth-testimonial-author">
              <div className="auth-t-avatar">SR</div>
              <div>
                <div className="auth-t-name">Sana Raza</div>
                <div className="auth-t-role">CTO, Orbita Labs</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — form via Outlet */}
      <div className="auth-panel-right">
        <div className="auth-panel-right-inner">
          {/* Mobile logo */}
          <div className="auth-mobile-logo">
            <div className="auth-brand-logo">TP</div>
            <span className="auth-brand-name">TechnoPixar</span>
          </div>

          {/* Tab switcher */}
          <div className="auth-tabs">
            <Link
              to="/login"
              className={`auth-tab ${isLogin ? 'auth-tab-active' : ''}`}
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className={`auth-tab ${!isLogin ? 'auth-tab-active' : ''}`}
            >
              Create Account
            </Link>
          </div>

          {/* Route content */}
          <Outlet />
        </div>
      </div>
    </div>
  );
}
