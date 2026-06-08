import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/slices/authSlice';
import { RiMailLine, RiLockLine, RiEyeLine, RiEyeOffLine, RiLoginBoxLine } from 'react-icons/ri';

const schema = yup.object({
  email: yup.string().email('Enter a valid email').required('Email is required'),
  password: yup.string().required('Password is required'),
});

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({ resolver: yupResolver(schema) });

  const onSubmit = async (data) => {
    setApiError('');
    try {
      await dispatch(loginUser({ email: data.email, password: data.password })).unwrap();
      navigate(from, { replace: true });
    } catch (err) {
      setApiError(err || 'Login failed. Please try again.');
    }
  };

  const isBusy = loading || isSubmitting;

  return (
    <div className="auth-form-wrapper">
      <div className="auth-form-header">
        <h1 className="auth-form-title">Welcome back</h1>
        <p className="auth-form-subtitle">Sign in to continue to your account</p>
      </div>

      {location.state?.from && !apiError && (
        <div className="alert alert-info">
          🔒 Please sign in to access that page
        </div>
      )}
      {apiError && <div className="alert alert-error">{apiError}</div>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label className="form-label">Email address</label>
          <div className="input-wrapper">
            <span className="input-icon"><RiMailLine /></span>
            <input
              {...register('email')}
              type="email"
              className={`form-input input-with-icon ${errors.email ? 'error' : ''}`}
              placeholder="you@example.com"
              autoComplete="email"
              autoFocus
            />
          </div>
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>

        <div className="form-group">
          <div className="form-label-row">
            <label className="form-label">Password</label>
            <button type="button" className="forgot-link">Forgot password?</button>
          </div>
          <div className="input-wrapper">
            <span className="input-icon"><RiLockLine /></span>
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              className={`form-input input-with-icon input-with-icon-right ${errors.password ? 'error' : ''}`}
              placeholder="Your password"
              autoComplete="current-password"
            />
            <button
              type="button"
              className="input-icon-right"
              onClick={() => setShowPassword(v => !v)}
              tabIndex={-1}
            >
              {showPassword ? <RiEyeOffLine /> : <RiEyeLine />}
            </button>
          </div>
          {errors.password && <p className="field-error">{errors.password.message}</p>}
        </div>

        <button type="submit" className="btn-primary" disabled={isBusy}>
          {isBusy
            ? <><span className="spinner" /> Signing in…</>
            : <><RiLoginBoxLine /> Sign In</>
          }
        </button>
      </form>
    </div>
  );
}
