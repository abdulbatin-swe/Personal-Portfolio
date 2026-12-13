import React, { useId, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

interface FormValues {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  honeypot: string;
}

type FormErrors = Partial<Record<'fullName' | 'email' | 'subject' | 'message', string>>;

type SubmitStatus =
  | { type: 'idle' }
  | { type: 'submitting' }
  | { type: 'success'; text: string }
  | { type: 'error'; text: string; unconfigured?: boolean };

const INITIAL_VALUES: FormValues = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
  honeypot: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function resolveFormspreeEndpoint(rawConfig: string | undefined): string | null {
  const trimmed = (rawConfig ?? '').trim();
  if (!trimmed) return null;
  if (trimmed.startsWith('https://formspree.io/')) {
    return trimmed;
  }
  // Allow clean short Formspree form IDs (e.g. "xabcd123")
  if (/^[a-zA-Z0-9_-]+$/.test(trimmed)) {
    return `https://formspree.io/f/${trimmed}`;
  }
  return null;
}

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  const cleanEmail = values.email.trim();
  if (!cleanEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(cleanEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 2) {
    errors.subject = 'Subject must be at least 2 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export const ContactForm: React.FC = () => {
  const formIdPrefix = useId();
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormErrors, boolean>>>({});
  const [status, setStatus] = useState<SubmitStatus>({ type: 'idle' });
  const isSubmittingRef = useRef(false);

  const isSubmitting = status.type === 'submitting';

  const handleFieldChange = (
    field: keyof FormValues,
    value: string,
  ) => {
    const nextValues = { ...values, [field]: value };
    setValues(nextValues);

    if (field !== 'honeypot' && touched[field]) {
      const nextErrors = validateForm(nextValues);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }

    if (status.type === 'error' || status.type === 'success') {
      setStatus({ type: 'idle' });
    }
  };

  const handleBlur = (field: keyof FormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Prevent duplicate concurrent submissions
    if (isSubmittingRef.current) return;

    // Silent honeypot check for automated spam bots
    if (values.honeypot.trim() !== '') {
      return;
    }

    const validationErrors = validateForm(values);
    setTouched({
      fullName: true,
      email: true,
      subject: true,
      message: true,
    });
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      setStatus({
        type: 'error',
        text: 'Please correct the highlighted fields before submitting.',
      });
      return;
    }

    const endpoint = resolveFormspreeEndpoint(import.meta.env.VITE_FORMSPREE_FORM_ID);
    if (!endpoint) {
      setStatus({
        type: 'error',
        unconfigured: true,
        text: `Form delivery is awaiting Formspree configuration (VITE_FORMSPREE_FORM_ID). Please email ${CONTACT_INFO.email} directly in the meantime.`,
      });
      return;
    }

    isSubmittingRef.current = true;
    setStatus({ type: 'submitting' });

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: values.fullName.trim(),
          email: values.email.trim(),
          subject: values.subject.trim(),
          message: values.message.trim(),
          _replyto: values.email.trim(),
          _subject: `[Portfolio Inquiry] ${values.subject.trim()}`,
          _gotcha: values.honeypot,
        }),
      });

      const payload = (await response.json().catch(() => null)) as {
        errors?: Array<{ message?: string }>;
        error?: string;
      } | null;

      if (!response.ok) {
        const remoteError =
          payload?.errors?.map((e) => e.message).filter(Boolean).join(' ') ||
          payload?.error ||
          'Unable to send your message right now. Please try again or email directly.';
        setStatus({ type: 'error', text: remoteError });
        return;
      }

      setValues(INITIAL_VALUES);
      setErrors({});
      setTouched({});
      setStatus({
        type: 'success',
        text: `Thank you! Your message has been sent to ${CONTACT_INFO.email}.`,
      });
    } catch {
      setStatus({
        type: 'error',
        text: `Network error while sending your message. Please check your connection or email ${CONTACT_INFO.email} directly.`,
      });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  const fullNameId = `${formIdPrefix}-fullname`;
  const emailId = `${formIdPrefix}-email`;
  const subjectId = `${formIdPrefix}-subject`;
  const messageId = `${formIdPrefix}-message`;

  return (
    <div className="contact-form-card">
      <div className="contact-form-card__header">
        <h3 className="editorial-heading contact-form-card__title">Send a Message</h3>
        <p className="contact-form-card__subtitle">
          Direct inquiry delivered to {CONTACT_INFO.email}
        </p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot field for basic spam filtering */}
        <div className="contact-form__honeypot" aria-hidden="true">
          <label htmlFor={`${formIdPrefix}-company`}>Leave this field empty</label>
          <input
            id={`${formIdPrefix}-company`}
            type="text"
            name="_gotcha"
            tabIndex={-1}
            autoComplete="off"
            value={values.honeypot}
            onChange={(e) => handleFieldChange('honeypot', e.target.value)}
          />
        </div>

        <div className="contact-form__row">
          <div className="contact-field">
            <label htmlFor={fullNameId} className="contact-field__label">
              Full Name <span aria-hidden="true">*</span>
            </label>
            <input
              id={fullNameId}
              name="fullName"
              type="text"
              required
              autoComplete="name"
              placeholder="Your full name"
              disabled={isSubmitting}
              value={values.fullName}
              onChange={(e) => handleFieldChange('fullName', e.target.value)}
              onBlur={() => handleBlur('fullName')}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? `${fullNameId}-error` : undefined}
              className={`contact-field__input ${errors.fullName ? 'has-error' : ''}`}
            />
            {errors.fullName && (
              <p id={`${fullNameId}-error`} className="contact-field__error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor={emailId} className="contact-field__label">
              Email Address <span aria-hidden="true">*</span>
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              disabled={isSubmitting}
              value={values.email}
              onChange={(e) => handleFieldChange('email', e.target.value)}
              onBlur={() => handleBlur('email')}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? `${emailId}-error` : undefined}
              className={`contact-field__input ${errors.email ? 'has-error' : ''}`}
            />
            {errors.email && (
              <p id={`${emailId}-error`} className="contact-field__error" role="alert">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor={subjectId} className="contact-field__label">
            Subject <span aria-hidden="true">*</span>
          </label>
          <input
            id={subjectId}
            name="subject"
            type="text"
            required
            placeholder="Internship opportunity, QA collaboration, or web project"
            disabled={isSubmitting}
            value={values.subject}
            onChange={(e) => handleFieldChange('subject', e.target.value)}
            onBlur={() => handleBlur('subject')}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={errors.subject ? `${subjectId}-error` : undefined}
            className={`contact-field__input ${errors.subject ? 'has-error' : ''}`}
          />
          {errors.subject && (
            <p id={`${subjectId}-error`} className="contact-field__error" role="alert">
              {errors.subject}
            </p>
          )}
        </div>

        <div className="contact-field">
          <label htmlFor={messageId} className="contact-field__label">
            Message <span aria-hidden="true">*</span>
          </label>
          <textarea
            id={messageId}
            name="message"
            required
            rows={4}
            placeholder="Write your message here..."
            disabled={isSubmitting}
            value={values.message}
            onChange={(e) => handleFieldChange('message', e.target.value)}
            onBlur={() => handleBlur('message')}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? `${messageId}-error` : undefined}
            className={`contact-field__input contact-field__textarea ${
              errors.message ? 'has-error' : ''
            }`}
          />
          {errors.message && (
            <p id={`${messageId}-error`} className="contact-field__error" role="alert">
              {errors.message}
            </p>
          )}
        </div>

        {status.type === 'success' && (
          <div className="contact-form__alert contact-form__alert--success" role="status">
            <CheckCircle2 size={18} strokeWidth={2} aria-hidden="true" />
            <span>{status.text}</span>
          </div>
        )}

        {status.type === 'error' && (
          <div className="contact-form__alert contact-form__alert--error" role="alert">
            <AlertCircle size={18} strokeWidth={2} aria-hidden="true" />
            <div>
              <span>{status.text}</span>
              {status.unconfigured && (
                <>
                  {' '}
                  <a href={CONTACT_INFO.mailtoHref} className="contact-form__alert-link">
                    Open email app
                  </a>
                </>
              )}
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          aria-busy={isSubmitting}
          className="btn btn--primary contact-form__submit"
        >
          {isSubmitting ? (
            <>
              <Loader2 size={17} className="spin-icon" aria-hidden="true" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send size={16} strokeWidth={1.85} aria-hidden="true" />
              <span>Send Message</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};
