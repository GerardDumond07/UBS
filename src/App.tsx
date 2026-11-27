/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Login } from './pages/Login';
import { BankingLayout } from './layouts/BankingLayout';
import { Dashboard } from './pages/banking/Dashboard';
import { Accounts } from './pages/banking/Accounts';
import { Transfers } from './pages/banking/Transfers';
import { Transactions } from './pages/banking/Transactions';
import { Documents } from './pages/banking/Documents';
import { Profile } from './pages/banking/Profile';
import { Messages } from './pages/banking/Messages';
import { Settings } from './pages/banking/Settings';
import { BankingProvider } from './context/BankingContext';

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BankingProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <PublicLayout>
                <Home />
              </PublicLayout>
            }
          />
          <Route path="/login" element={<Login />} />

          {/* Banking Portal Routes */}
          <Route
            path="/dashboard"
            element={
              <BankingLayout>
                <Dashboard />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/accounts"
            element={
              <BankingLayout>
                <Accounts />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/transfers"
            element={
              <BankingLayout>
                <Transfers />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/transactions"
            element={
              <BankingLayout>
                <Transactions />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/documents"
            element={
              <BankingLayout>
                <Documents />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/profile"
            element={
              <BankingLayout>
                <Profile />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/messages"
            element={
              <BankingLayout>
                <Messages />
              </BankingLayout>
            }
          />
          <Route
            path="/dashboard/settings"
            element={
              <BankingLayout>
                <Settings />
              </BankingLayout>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
    </BankingProvider>
  );
}
