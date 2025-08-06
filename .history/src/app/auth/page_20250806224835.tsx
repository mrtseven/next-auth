'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Input from '@/components/Input/Input';
import Button from '@/components/Button/Button';
import { loginSchema } from '@/utils/validation';
import styles from './auth.module.scss';

export default function AuthPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [error, setError] = useState<string>('');
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const { login, isLoading, isAuthenticated } = useAuth();
  const router = useRouter();

  // Redirect if already authenticated // اگر کاربر قبلا وارد شده بود، به صفحه داشبورد هدایت می شود
  useEffect(() => {
    if (isAuthenticated) {
      router.replace('/dashboard');
    }
  }, [isAuthenticated, router]);

  const validateForm = () => {
    try {
      loginSchema.parse({ phoneNumber });
      setValidationErrors({});
      return true;
    } catch (error: any) {
      const errors: Record<string, string> = {};
      error.errors?.forEach((err: any) => {
        errors[err.path[0]] = err.message;
      });
      setValidationErrors(errors);
      return false;
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!validateForm()) {
      return;
    }

    try {
      await login(phoneNumber);
      router.push('/dashboard');
    } catch (err: any) {
      setError(err.message || 'Login failed. Please try again.');
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPhoneNumber(value);
    
    // Clear validation errors when user starts typing // پاک کردن خطاهای اعتبارسنجی هنگامی که کاربر شروع به تایپ می کند
    if (validationErrors.phoneNumber) {
      setValidationErrors(prev => ({
        ...prev,
        phoneNumber: ''
      }));
    }
    
    // Clear general error
    if (error) {
      setError('');
    }
  };

  if (isAuthenticated) {
    return null; // Will redirect via useEffect // به صفحه داشبورد هدایت می شود
  }

  return (
    <div className={styles.authContainer}>
      <div className={styles.authCard}>
        <div className={styles.authHeader}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>
            Please enter your Iranian mobile number to continue
          </p>
        </div>

        <form onSubmit={handleSubmit} className={styles.authForm}>
          <Input
            label="شماره موبایل"
            type="tel"
            placeholder="09113177411"
            value={phoneNumber}
            onChange={handlePhoneNumberChange}
            error={validationErrors.phoneNumber}
            fullWidth
            id="phoneNumber"
            autoComplete="tel"
            maxLength={11}
          />

          {error && (
            <div className={styles.errorAlert}>
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="primary"
            size="large"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? 'در حال ورود...' : 'ورود'}
          </Button>
        </form>

        <div className={styles.authFooter}>
          <p className={styles.footerText}>
            همانطور که درخواست شد 
            این یک سیستم احراز هویت آزمایشی است که اطلاعات کاربر تصادفی را برای منظور آزمایشی دریافت می کند.
          </p>
        </div>
      </div>
    </div>
  );
}