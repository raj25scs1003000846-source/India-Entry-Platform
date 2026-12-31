import React, { useEffect, useState } from 'react';
import { CheckCircle2, Info, Lock } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import type { MockAuthUser } from '../../types/assessment';
import { makeId, setPreviewAuthUser } from '../../services/assessmentService';

export type AuthMode = 'signin' | 'signup';

interface AuthModalProps {
  open: boolean;
  initialMode?: AuthMode;
  onClose: () => void;
  onAuthenticated?: (user: MockAuthUser) => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  open,
  initialMode = 'signin',
  onClose,
  onAuthenticated,
}) => {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [fullName, setFullName] = useState('');
  const [organization, setOrganization] = useState('');
  const [accountType, setAccountType] = useState<'investor' | 'professional'>('investor');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
      setSubmitted(false);
    }
  }, [open, initialMode]);

  const handleClose = () => {
    setError('');
    setSubmitted(false);
    setPassword('');
    onClose();
  };

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setError('');
    setSubmitted(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'signup' && !fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setError('Please enter a valid work email address.');
      return;
    }
    if (password.trim().length < 6) {
      setError('Please enter a password of at least 6 characters.');
      return;
    }
    setError('');
    const user: MockAuthUser = {
      investorId: makeId('inv'),
      fullName: fullName.trim() || email.split('@')[0],
      email: email.trim(),
      organization: organization.trim() || 'Foreign Enterprise',
      accountType,
      signedInAt: new Date().toISOString(),
    };
    setPreviewAuthUser(user);
    setSubmitted(true);
    if (onAuthenticated) {
      onAuthenticated(user);
    }
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title={mode === 'signin' ? 'Sign In to India Entry Platform' : 'Create Your Account'}
      subtitle={
        mode === 'signin'
          ? 'Access your saved diagnostics, checklists, and workspace (preview).'
          : 'Start planning your India-entry roadmap or CA/CS practice profile (preview).'
      }
      maxWidthClass="max-w-md"
    >
      <div className="space-y-5">
        {/* Segmented Mode Switcher */}
        <div
          className="grid grid-cols-2 rounded-lg border border-[#E4E7EC] bg-[#F8FAFC] p-1"
          role="tablist"
          aria-label="Authentication mode"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signin'}
            onClick={() => switchMode('signin')}
            className={`rounded-md py-2 text-xs font-semibold transition ${
              mode === 'signin'
                ? 'bg-[#102B46] text-white shadow-xs'
                : 'text-[#475467] hover:text-[#102B46]'
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'signup'}
            onClick={() => switchMode('signup')}
            className={`rounded-md py-2 text-xs font-semibold transition ${
              mode === 'signup'
                ? 'bg-[#102B46] text-white shadow-xs'
                : 'text-[#475467] hover:text-[#102B46]'
            }`}
          >
            Sign Up
          </button>
        </div>

        {submitted ? (
          <div className="py-5 text-center space-y-4">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#ECFDF3] text-[#027A48]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <h4 className="font-display text-lg font-bold text-[#102B46]">
                {mode === 'signin' ? 'Sign-In Preview Complete' : 'Account Preview Created'}
              </h4>
              <p className="mt-1.5 text-xs sm:text-[13px] leading-relaxed text-[#667085]">
                No credentials were sent to a live server. This frontend preview keeps all
                authentication flows local until backend services are connected.
              </p>
            </div>
            <Button variant="primary" size="md" className="w-full" onClick={handleClose}>
              Continue Exploring
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            {error && (
              <div className="rounded-lg border border-[#FECDCA] bg-[#FEF3F2] px-3.5 py-2.5 text-xs font-medium text-[#B42318]">
                {error}
              </div>
            )}

            {mode === 'signup' && (
              <>
                <div>
                  <label
                    htmlFor="auth-account-type"
                    className="block text-xs font-semibold text-[#102B46] mb-1.5"
                  >
                    I am joining as
                  </label>
                  <select
                    id="auth-account-type"
                    value={accountType}
                    onChange={(e) =>
                      setAccountType(e.target.value as 'investor' | 'professional')
                    }
                    className="w-full rounded-lg border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm text-[#172536] focus:border-[#C69A55] focus:outline-none"
                  >
                    <option value="investor">Foreign Company / Investor</option>
                    <option value="professional">Independent CA / CS Professional</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="auth-full-name"
                    className="block text-xs font-semibold text-[#102B46] mb-1.5"
                  >
                    Full Name *
                  </label>
                  <input
                    id="auth-full-name"
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Kenji Takahashi"
                    className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-organization"
                    className="block text-xs font-semibold text-[#102B46] mb-1.5"
                  >
                    Company / Practice Name
                  </label>
                  <input
                    id="auth-organization"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="Global Manufacturing Ltd."
                    className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
                  />
                </div>
              </>
            )}

            <div>
              <label
                htmlFor="auth-email"
                className="block text-xs font-semibold text-[#102B46] mb-1.5"
              >
                Work Email *
              </label>
              <input
                id="auth-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.example"
                autoComplete="email"
                className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="auth-password"
                className="block text-xs font-semibold text-[#102B46] mb-1.5"
              >
                Password *
              </label>
              <input
                id="auth-password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Minimum 6 characters"
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                className="w-full rounded-lg border border-[#D0D5DD] px-3.5 py-2.5 text-sm focus:border-[#C69A55] focus:outline-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg" className="w-full">
              <Lock className="h-3.5 w-3.5 text-[#D9B67A]" />
              <span>{mode === 'signin' ? 'Sign In (Preview)' : 'Create Account (Preview)'}</span>
            </Button>

            <div className="flex items-start gap-2 rounded-lg border border-[#E5DFD3] bg-[#F7F4ED] px-3 py-2.5 text-[11.5px] leading-relaxed text-[#7D5E29]">
              <Info className="h-3.5 w-3.5 shrink-0 mt-0.5 text-[#9E783B]" />
              <span>
                Frontend preview only — no backend authentication service is connected in
                this build.
              </span>
            </div>
          </form>
        )}
      </div>
    </Modal>
  );
};
