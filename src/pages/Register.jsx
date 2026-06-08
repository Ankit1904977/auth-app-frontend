import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser } from '../redux/slices/authSlice';
import {
  RiUserLine, RiMailLine, RiLockLine,
  RiEyeLine, RiEyeOffLine, RiShieldLine, RiUserAddLine
} from 'react-icons/ri';

const schema = yup.object({
  name: yup.string().trim().min(2, 'Name must be at least 2 characters').required('Full name is required'),
  email: yup.string().email('Enter a valid email').required('Email is required'),
  role: yup.string().oneOf(['user', 'admin']).required(),
  password: yup.string().min(6, 'Password must be at least 6 characters').required('Password is required'),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),
});

export default function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { loading } = useSelector((state) => state.auth);
  const [apiError, setApiError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(schema),
    defaultValues: { role: 'user' },
  });

  const password = watch('password', '');
  const strength = !password ? 0 : password.length < 6 ? 1 : password.length < 10 ? 2 : 3;
  const strengthLabels = ['', 'Weak', 'Fair', 'Strong'];
  const strengthColors = ['', '#ff6584', '#f5a623', '#43e97b'];

  const onSubmit = async (data) => {
    setApiError('');
    try {
      await dispatch(registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        role: data.role,
      })).unwrap();
      navigate('/dashboard');
    } catch (err) {
      setApiError(err || 'Registration failed. Please try again.');
    }
  };

  const isBusy = loading || isSubmitting;

  return (
    <div className="auth-form-wrapper">
      <div className="auth-form-header">
        <h1 className="auth-form-title">Create account</h1>
        <p className="auth-form-subtitle">Join and get started in seconds</p>
      </div>

      {apiError && <div className="alert alert-error">{apiError}</div>}

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="form-group">
          <label className="form-label">Full name</label>
          <div className="input-wrapper">
            <span className="input-icon"><RiUserLine /></span>
            <input
              {...register('name')}
              className={`form-input input-with-icon ${errors.name ? 'error' : ''}`}
              placeholder="Alex Johnson"
              autoComplete="name"
              autoFocus
            />
          </div>
          {errors.name && <p className="field-error">{errors.name.message}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Email address</label>
          <div className="input-wrapper">
            <span className="input-icon"><RiMailLine /></span>
            <input
              {...register('email')}
              type="email"
              className={`form-input input-with-icon ${errors.email ? 'error' : ''}`}
              placeholder="alex@example.com"
              autoComplete="email"
            />
          </div>
          {errors.email && <p className="field-error">{errors.email.message}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Account role</label>
          <div className="input-wrapper">
            <span className="input-icon"><RiShieldLine /></span>
            <select
              {...register('role')}
              className={`form-input form-select input-with-icon ${errors.role ? 'error' : ''}`}
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label className="form-label">Password</label>
          <div className="input-wrapper">
            <span className="input-icon"><RiLockLine /></span>
            <input
              {...register('password')}
              type={showPassword ? 'text' : 'password'}
              className={`form-input input-with-icon input-with-icon-right ${errors.password ? 'error' : ''}`}
              placeholder="At least 6 characters"
              autoComplete="new-password"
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
          {password && (
            <div className="password-strength">
              <div className="strength-bar">
                {[1, 2, 3].map(i => (
                  <div
                    key={i}
                    className="strength-segment"
                    style={{ background: i <= strength ? strengthColors[strength] : 'var(--border)' }}
                  />
                ))}
              </div>
              <span className="strength-label" style={{ color: strengthColors[strength] }}>
                {strengthLabels[strength]}
              </span>
            </div>
          )}
          {errors.password && <p className="field-error">{errors.password.message}</p>}
        </div>

        <div className="form-group">
          <label className="form-label">Confirm password</label>
          <div className="input-wrapper">
            <span className="input-icon"><RiLockLine /></span>
            <input
              {...register('confirmPassword')}
              type={showConfirm ? 'text' : 'password'}
              className={`form-input input-with-icon input-with-icon-right ${errors.confirmPassword ? 'error' : ''}`}
              placeholder="Repeat your password"
              autoComplete="new-password"
            />
            <button
              type="button"
              className="input-icon-right"
              onClick={() => setShowConfirm(v => !v)}
              tabIndex={-1}
            >
              {showConfirm ? <RiEyeOffLine /> : <RiEyeLine />}
            </button>
          </div>
          {errors.confirmPassword && <p className="field-error">{errors.confirmPassword.message}</p>}
        </div>

        <button type="submit" className="btn-primary" disabled={isBusy}>
          {isBusy
            ? <><span className="spinner" /> Creating account…</>
            : <><RiUserAddLine /> Create Account</>
          }
        </button>
      </form>
    </div>
  );
}
