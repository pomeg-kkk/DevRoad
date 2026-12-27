import { useState } from 'react';
import { Navigate, useLocation } from 'react-router-dom';

import { supabase } from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import {
  Loading,
  ErrorState,
} from '../components/AsyncStates';

export default function Login() {
  const { user, loading } = useAuth();
  const location = useLocation();

  const [mode, setMode] = useState('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const isSignUp = mode === 'signup';

  async function handleSubmit(event) {
    event.preventDefault();

    setSubmitting(true);
    setError('');
    setMessage('');

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/`,
          },
        });

        if (error) throw error;

        if (!data.session) {
          setMessage('이메일 인증을 완료한 뒤 로그인해주세요.');
          setMode('login');
          setPassword('');
        }
      } else {
        const { error } =
          await supabase.auth.signInWithPassword({
            email: email.trim(),
            password,
          });

        if (error) throw error;
      }
    } catch (error) {
      setError(`인증 요청 실패: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  }

  if (loading) {
    return <Loading />;
  }

  if (user) {
    return (
      <Navigate
        to={location.state?.from || '/'}
        replace
      />
    );
  }

  return (
    <section className="auth-container">
      <div className="page-card auth-card">
        <h2>{isSignUp ? '회원가입' : '로그인'}</h2>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label htmlFor="email">이메일</label>

          <input
            id="email"
            type="email"
            value={email}
            required
            disabled={submitting}
            autoComplete="email"
            placeholder="이메일을 입력하세요"
            onChange={(event) => setEmail(event.target.value)}
          />

          <label htmlFor="password">비밀번호</label>

          <input
            id="password"
            type="password"
            value={password}
            required
            minLength={isSignUp ? 8 : undefined}
            disabled={submitting}
            autoComplete={
              isSignUp ? 'new-password' : 'current-password'
            }
            placeholder="비밀번호를 입력하세요"
            onChange={(event) =>
              setPassword(event.target.value)
            }
          />

          {error && <ErrorState message={error} />}

          {message && (
            <p className="success-message" role="status">
              {message}
            </p>
          )}

          <button
            className="primary-button"
            type="submit"
            disabled={submitting}
          >
            {submitting
              ? '처리 중...'
              : isSignUp
                ? '회원가입'
                : '로그인'}
          </button>
        </form>

        <button
          className="text-button"
          type="button"
          disabled={submitting}
          onClick={() => {
            setMode(isSignUp ? 'login' : 'signup');
            setError('');
            setMessage('');
            setPassword('');
          }}
        >
          {isSignUp
            ? '이미 계정이 있나요? 로그인'
            : '계정이 없나요? 회원가입'}
        </button>
      </div>
    </section>
  );
}