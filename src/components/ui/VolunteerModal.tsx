import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { createPortal } from 'react-dom';
import { sendVolunteerEmail } from '@/lib/emailjs';
import { X, Send, UserPlus } from 'lucide-react';
import { useCmsSection } from '@/lib/cms/useHomepageContent';
import { list, text } from '@/lib/cms/helpers';

type Option = { value?: string; label?: string };

interface VolunteerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const VolunteerModal: React.FC<VolunteerModalProps> = ({ isOpen, onClose }) => {
  const { i18n } = useTranslation();
  const form = useCmsSection('volunteer_form');
  const v = (key: string) => text(form[key]);
  const options = (key: string) =>
    list<Option>(form[key])
      .map((o) => ({ value: text(o.value) || text(o.label), label: text(o.label) }))
      .filter((o) => o.label);
  const [isVisible, setIsVisible] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen, mounted]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => setIsVisible(true), 10);
      return () => clearTimeout(timer);
    } else {
      setIsVisible(false);
      setSubmitStatus('idle');
    }
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');

    const form = new FormData(e.currentTarget);

    try {
      await sendVolunteerEmail({
        name: String(form.get('name') ?? ''),
        email: String(form.get('email') ?? ''),
        phone: String(form.get('phone') ?? ''),
        interest: String(form.get('interest') ?? ''),
        availability: String(form.get('availability') ?? ''),
        message: String(form.get('message') ?? ''),
      });
      setSubmitStatus('success');
      setTimeout(onClose, 2000);
    } catch (error) {
      console.error('Volunteer form error:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen || !mounted) return null;

  const isBengali = i18n.language === 'bn';

  return createPortal(
    <div className="fixed inset-0 z-[1200] flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black transition-opacity duration-300 ${
          isVisible ? 'bg-opacity-50' : 'bg-opacity-0'
        }`}
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className={`relative bg-white rounded-2xl shadow-2xl max-w-2xl w-full my-8 transform transition-all duration-300 ${
          isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-secondary-teal text-white p-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <UserPlus className="w-7 h-7" />
              <h2 className={`text-2xl font-bold ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                {v('title')}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[70vh]">
          {submitStatus === 'success' ? (
            <div className="text-center py-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className={`text-2xl font-bold text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                {v('successTitle')}
              </h3>
              <p className={`text-light-muted ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                {v('successMessage')}
              </p>
            </div>
          ) : submitStatus === 'error' ? (
            <div className="text-center py-8">
              <p className={`text-red-600 mb-4 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                {v('errorMessage')}
              </p>
              <button
                type="button"
                onClick={() => setSubmitStatus('idle')}
                className="btn-primary"
              >
                {v('retryText')}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name */}
              <div>
                <label className={`block text-sm font-medium text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                  {v('nameLabel')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full px-4 py-3 bg-light-bg border border-light-border rounded-lg text-light-text placeholder-light-muted focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder={v('namePlaceholder')}
                />
              </div>

              {/* Email */}
              <div>
                <label className={`block text-sm font-medium text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                  {v('emailLabel')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 bg-light-bg border border-light-border rounded-lg text-light-text placeholder-light-muted focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder={v('emailPlaceholder')}
                />
              </div>

              {/* Phone */}
              <div>
                <label className={`block text-sm font-medium text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                  {v('phoneLabel')} <span className="text-red-500">*</span>
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  className="w-full px-4 py-3 bg-light-bg border border-light-border rounded-lg text-light-text placeholder-light-muted focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder={v('phonePlaceholder')}
                />
              </div>

              {/* Interest Area */}
              <div>
                <label className={`block text-sm font-medium text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                  {v('interestLabel')} <span className="text-red-500">*</span>
                </label>
                <select
                  name="interest"
                  required
                  className="w-full px-4 py-3 bg-light-bg border border-light-border rounded-lg text-light-text focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  <option value="">{v('interestPlaceholder')}</option>
                  {options('interestOptions').map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Availability */}
              <div>
                <label className={`block text-sm font-medium text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                  {v('availabilityLabel')}
                </label>
                <select
                  name="availability"
                  className="w-full px-4 py-3 bg-light-bg border border-light-border rounded-lg text-light-text focus:outline-none focus:ring-2 focus:ring-primary"
                >
                  {options('availabilityOptions').map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label className={`block text-sm font-medium text-light-text mb-2 ${isBengali ? 'font-bornomala' : 'font-sans'}`}>
                  {v('messageLabel')}
                </label>
                <textarea
                  name="message"
                  rows={4}
                  className="w-full px-4 py-3 bg-light-bg border border-light-border rounded-lg text-light-text placeholder-light-muted focus:outline-none focus:ring-2 focus:ring-primary resize-none"
                  placeholder={v('messagePlaceholder')}
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full bg-primary hover:bg-primary/90 text-white px-6 py-3 rounded-lg transition-colors duration-200 font-medium flex items-center justify-center space-x-2 disabled:opacity-50 ${isBengali ? 'font-bornomala' : 'font-sans'}`}
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>{v('submittingText')}</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>{v('submitText')}</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default VolunteerModal;
