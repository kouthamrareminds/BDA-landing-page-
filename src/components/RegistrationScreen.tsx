import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  validateContactNumber,
  validateEmail,
  validateFullName,
  validateOrganisation,
  validateParticipant,
  type ParticipantInfo,
} from '../utils/validation';

interface RegistrationScreenProps {
  initialData: ParticipantInfo;
  onBack: () => void;
  onSubmit: (normalised: ParticipantInfo) => void;
}

type FieldKey = keyof ParticipantInfo;

export function RegistrationScreen({
  initialData,
  onBack,
  onSubmit,
}: RegistrationScreenProps) {
  const [form, setForm] = useState<ParticipantInfo>(initialData);
  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});

  const validation = validateParticipant(form);

  const getFieldError = (field: FieldKey): string | undefined => {
    if (!touched[field]) return undefined;
    switch (field) {
      case 'fullName':
        return validateFullName(form.fullName).error;
      case 'email':
        return validateEmail(form.email).error;
      case 'contactNumber':
        return validateContactNumber(form.contactNumber).error;
      case 'organisation':
        return validateOrganisation(form.organisation).error;
    }
  };

  const handleChange = (field: FieldKey, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleBlur = (field: FieldKey) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setTouched({
      fullName: true,
      email: true,
      contactNumber: true,
      organisation: true,
    });
    if (!validation.valid) return;
    onSubmit(validation.normalised);
  };

  return (
    <section className="animate-fade-slide-up mx-auto flex min-h-[100dvh] w-full max-w-xl flex-col justify-between px-5 py-7 sm:px-8 sm:py-10">
      <div>
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg px-2 text-sm font-medium text-[#BCC8D8] transition-colors hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7BA83]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back</span>
          </button>
          <img
            src="/logo/rareminds-logo.png"
            alt="Rareminds"
            className="h-10 w-auto object-contain sm:h-12"
          />
          <span className="text-xs font-semibold tracking-[0.22em] text-[#D7BA83] uppercase">
            ANTARDRISTI
          </span>
        </div>

        {/* Heading */}
        <header className="mt-6">
          <p className="text-xs font-semibold tracking-[0.18em] text-[#D7BA83] uppercase">
            Participant Registration
          </p>
          <h1 className="font-display mt-2 text-2xl font-semibold text-[#F8FAFC] sm:text-4xl">
            Your leadership journey starts here.
          </h1>
        </header>

        {/* Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-6 rounded-2xl border border-[#34445A] bg-[#17263B]/90 p-5 shadow-xl sm:p-7"
        >
          <div className="space-y-5">
            {/* Full Name */}
            <div>
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-[#F8FAFC]"
              >
                Full Name <span className="text-[#D7BA83]">*</span>
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                value={form.fullName}
                onChange={(e) => handleChange('fullName', e.target.value)}
                onBlur={() => handleBlur('fullName')}
                placeholder="e.g., Dr. Subhashini Ramaswamy"
                aria-invalid={Boolean(getFieldError('fullName'))}
                aria-describedby={getFieldError('fullName') ? 'fullName-error' : undefined}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#34445A] bg-[#101D30] px-4 py-2.5 text-base text-[#F8FAFC] placeholder-[#BCC8D8]/45 transition-colors focus:border-[#D7BA83] focus:outline-none"
              />
              {getFieldError('fullName') && (
                <p id="fullName-error" className="mt-1.5 text-xs text-rose-300" role="alert">
                  {getFieldError('fullName')}
                </p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-[#F8FAFC]"
              >
                Email Address <span className="text-[#D7BA83]">*</span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                inputMode="email"
                required
                value={form.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                placeholder="name@organisation.gov.in"
                aria-invalid={Boolean(getFieldError('email'))}
                aria-describedby={getFieldError('email') ? 'email-error' : undefined}
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#34445A] bg-[#101D30] px-4 py-2.5 text-base text-[#F8FAFC] placeholder-[#BCC8D8]/45 transition-colors focus:border-[#D7BA83] focus:outline-none"
              />
              {getFieldError('email') && (
                <p id="email-error" className="mt-1.5 text-xs text-rose-300" role="alert">
                  {getFieldError('email')}
                </p>
              )}
            </div>

            {/* Contact Number */}
            <div>
              <label
                htmlFor="contactNumber"
                className="block text-sm font-medium text-[#F8FAFC]"
              >
                Contact Number <span className="text-[#D7BA83]">*</span>
              </label>
              <input
                id="contactNumber"
                name="contactNumber"
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                required
                value={form.contactNumber}
                onChange={(e) => handleChange('contactNumber', e.target.value)}
                onBlur={() => handleBlur('contactNumber')}
                placeholder="+91 98765 43210"
                aria-invalid={Boolean(getFieldError('contactNumber'))}
                aria-describedby={
                  getFieldError('contactNumber') ? 'contactNumber-error' : 'contactNumber-hint'
                }
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#34445A] bg-[#101D30] px-4 py-2.5 text-base text-[#F8FAFC] placeholder-[#BCC8D8]/45 transition-colors focus:border-[#D7BA83] focus:outline-none"
              />
              <p id="contactNumber-hint" className="mt-1 text-[11px] text-[#BCC8D8]/80">
                Default +91 for Indian mobile numbers. Include country code for international numbers.
              </p>
              {getFieldError('contactNumber') && (
                <p id="contactNumber-error" className="mt-1 text-xs text-rose-300" role="alert">
                  {getFieldError('contactNumber')}
                </p>
              )}
            </div>

            {/* Organisation Name */}
            <div>
              <label
                htmlFor="organisation"
                className="block text-sm font-medium text-[#F8FAFC]"
              >
                Organisation Name <span className="text-[#D7BA83]">*</span>
              </label>
              <input
                id="organisation"
                name="organisation"
                type="text"
                autoComplete="organization"
                required
                value={form.organisation}
                onChange={(e) => handleChange('organisation', e.target.value)}
                onBlur={() => handleBlur('organisation')}
                placeholder="Bangalore Development Authority"
                aria-invalid={Boolean(getFieldError('organisation'))}
                aria-describedby={
                  getFieldError('organisation') ? 'organisation-error' : undefined
                }
                className="mt-1.5 min-h-[46px] w-full rounded-xl border border-[#34445A] bg-[#101D30] px-4 py-2.5 text-base text-[#F8FAFC] placeholder-[#BCC8D8]/45 transition-colors focus:border-[#D7BA83] focus:outline-none"
              />
              {getFieldError('organisation') && (
                <p id="organisation-error" className="mt-1.5 text-xs text-rose-300" role="alert">
                  {getFieldError('organisation')}
                </p>
              )}
            </div>
          </div>

          {/* Privacy Notice */}
          <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-[#34445A]/70 bg-[#101D30]/80 p-3.5 text-xs leading-relaxed text-[#BCC8D8]">
            <ShieldCheck
              className="mt-0.5 h-4 w-4 shrink-0 text-[#D7BA83]"
              aria-hidden="true"
            />
            <p>
              Your details and responses are recorded solely for event administration and
              your personal leadership reflection. Individual leadership results will not be
              publicly displayed or used for marketing without your separate permission.
            </p>
          </div>

          {/* Submit CTA */}
          <button
            type="submit"
            disabled={!validation.valid}
            className="mt-6 flex min-h-[52px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7BA83] to-[#F1D9A7] px-6 py-3.5 text-base font-semibold text-[#0B1424] shadow-[0_10px_28px_rgba(215,186,131,0.2)] transition-all duration-200 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D9A7] disabled:cursor-not-allowed disabled:opacity-45 disabled:shadow-none"
          >
            <span>Begin My Journey</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </form>
      </div>

      <footer className="mt-6 text-center text-[11px] tracking-wider text-[#BCC8D8]/70 uppercase">
        Powered by Rareminds
      </footer>
    </section>
  );
}
