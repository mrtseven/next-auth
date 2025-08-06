'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Button from '@/components/Button/Button';
import styles from './dashboard.module.scss';

export default function DashboardPage() {
  const { user, logout, isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  // Redirect if not authenticated // اگر کاربر وارد نشده بود، به صفحه ورود هدایت می شود
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace('/auth');
    }
  }, [isAuthenticated, isLoading, router]);

  const handleLogout = () => {
    logout();
    router.push('/auth');
  };

  // Show loading while checking auth status // نمایش لودینگ هنگامی که بررسی می شود که آیا کاربر وارد شده است یا خیر
  if (isLoading) {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.loadingSpinner}></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  // Show nothing if not authenticated (will redirect) // نمایش هیچی اگر کاربر وارد نشده بود
  if (!isAuthenticated || !user) {
    return null;
  }

  return (
    <div className={styles.dashboardContainer}>
      <div className={styles.dashboardContent}>
        <header className={styles.dashboardHeader}>
          <div className={styles.welcomeSection}>
            <h1 className={styles.welcomeTitle}>
              Welcome to the Dashboard
            </h1>
            <p className={styles.welcomeSubtitle}>
              Hello, {user.name.first} {user.name.last}!
            </p>
          </div>
          
          <Button
            variant="outline"
            size="medium"
            onClick={handleLogout}
            className={styles.logoutButton}
          >
            Logout
          </Button>
        </header>

        <main className={styles.dashboardMain}>
          <div className={styles.userCard}>
            <div className={styles.userAvatar}>
              <Image
                width={100} 
                src={user.picture.large} 
                alt={`${user.name.first} ${user.name.last}`}
                className={styles.avatarImage}
              />
            </div>
            
            <div className={styles.userInfo}>
              <h2 className={styles.userName}>
                {user.name.title} {user.name.first} {user.name.last}
              </h2>
              
              <div className={styles.userDetails}>
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Email:</span>
                  <span className={styles.detailValue}>{user.email}</span>
                </div>
                
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Phone:</span>
                  <span className={styles.detailValue}>{user.phone}</span>
                </div>
                
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Location:</span>
                  <span className={styles.detailValue}>
                    {user.location.city}, {user.location.state}, {user.location.country}
                  </span>
                </div>
                
                <div className={styles.detailItem}>
                  <span className={styles.detailLabel}>Age:</span>
                  <span className={styles.detailValue}>{user.dob.age} years old</span>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3 className={styles.statTitle}>Account Status</h3>
              <p className={styles.statValue}>Active</p>
            </div>
            
            <div className={styles.statCard}>
              <h3 className={styles.statTitle}>Member Since</h3>
              <p className={styles.statValue}>
                {new Date(user.registered.date).getFullYear()}
              </p>
            </div>
            
            <div className={styles.statCard}>
              <h3 className={styles.statTitle}>Country</h3>
              <p className={styles.statValue}>{user.nat}</p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}