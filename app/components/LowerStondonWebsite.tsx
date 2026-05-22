'use client';

import { useState } from 'react';
import Image from 'next/image';

interface FormData {
  name: string;
  contact: string;
  message: string;
}

interface FormErrors {
  name?: string;
  contact?: string;
  message?: string;
}

export default function LowerStondonWebsite() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    contact: '',
    message: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (!formData.contact.trim()) {
      newErrors.contact = 'Contact details are required';
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const phoneRegex = /^[\d\s\-\+\(\)]+$/;
      if (!emailRegex.test(formData.contact) && !phoneRegex.test(formData.contact)) {
        newErrors.contact = 'Please enter a valid email or phone number';
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = 'Message is required';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Message must be at least 10 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error for this field when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined,
      }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');

    try {
      const response = await fetch('https://formspree.io/f/xykvjoyk', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setSubmitStatus('success');
        setFormData({ name: '', contact: '', message: '' });
        setTimeout(() => setSubmitStatus('idle'), 5000);
      } else {
        setSubmitStatus('error');
      }
    } catch (error) {
      setSubmitStatus('error');
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Availability Banner */}
      <div className="bg-slate-900 text-slate-100 py-3 px-6 text-center text-sm md:text-base">
        <p className="font-semibold">
          ⏰ Available daily from 3pm–9pm | Fast, friendly service
        </p>
      </div>

      {/* Gallery Section */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">
            Project Transformations
          </h2>
          <p className="text-slate-600 text-lg mb-10">
            Add your own project photos here to showcase transformations.
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Before Photo */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-slate-700">Before Photo</label>
              <div className="bg-slate-800 rounded-3xl h-72 flex items-center justify-center text-slate-400 text-xl border-2 border-dashed border-slate-700 hover:border-slate-600 transition cursor-pointer relative overflow-hidden group">
                <div className="text-center">
                  <p className="mb-2">📷</p>
                  <p>Click to upload before photo</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  aria-label="Upload before photo"
                />
              </div>
            </div>

            {/* After Photo */}
            <div className="flex flex-col gap-3">
              <label className="text-sm font-semibold text-slate-700">After Photo</label>
              <div className="bg-slate-800 rounded-3xl h-72 flex items-center justify-center text-slate-400 text-xl border-2 border-dashed border-slate-700 hover:border-slate-600 transition cursor-pointer relative overflow-hidden group">
                <div className="text-center">
                  <p className="mb-2">📷</p>
                  <p>Click to upload after photo</p>
                </div>
                <input
                  type="file"
                  accept="image/*"
                  className="absolute inset-0 opacity-0 cursor-pointer"
                  aria-label="Upload after photo"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-slate-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-slate-900">
            Get 50% Off Your First Quote
          </h2>

          <p className="text-slate-600 text-lg mb-10">
            Message us today for fast, friendly service. Get 50% off your first quote.
          </p>

          {/* Contact Details Card */}
          <div className="bg-white rounded-2xl p-6 md:p-8 mb-8 text-left shadow-md border border-slate-200">
            <h3 className="text-2xl font-bold mb-6 text-slate-900">Contact Details</h3>

            <div className="space-y-4">
              <div>
                <p className="mb-2">
                  <span className="font-semibold text-slate-900">Email:</span>{' '}
                  <a
                    href="mailto:joshuajosephpease@icloud.com"
                    className="text-slate-900 underline hover:text-slate-700 transition"
                  >
                    joshuajosephpease@icloud.com
                  </a>
                </p>
              </div>

              <div>
                <p>
                  <span className="font-semibold text-slate-900">Phone:</span>{' '}
                  <a
                    href="tel:07368585819"
                    className="text-slate-900 underline hover:text-slate-700 transition"
                  >
                    07368 585819
                  </a>
                </p>
                <p className="text-slate-600 text-sm mt-1">
                  Available daily: 3pm–9pm
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="bg-white rounded-3xl shadow-xl p-8 md:p-12 space-y-6 text-left border border-slate-200"
          >
            {/* Status Messages */}
            {submitStatus === 'success' && (
              <div
                className="bg-green-50 border border-green-200 rounded-xl p-4 text-green-800"
                role="alert"
                aria-live="polite"
              >
                ✓ Quote request sent! We'll contact you within 24 hours.
              </div>
            )}

            {submitStatus === 'error' && (
              <div
                className="bg-red-50 border border-red-200 rounded-xl p-4 text-red-800"
                role="alert"
                aria-live="polite"
              >
                ✗ Something went wrong. Please try again or contact us directly.
              </div>
            )}

            {/* Name Field */}
            <div>
              <label htmlFor="name" className="block mb-2 font-semibold text-slate-900">
                Name <span className="text-red-500" aria-label="required">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your name"
                className={`w-full border rounded-xl px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-slate-900 ${
                  errors.name
                    ? 'border-red-500 bg-red-50'
                    : 'border-slate-300 bg-white'
                }`}
                aria-invalid={!!errors.name}
                aria-describedby={errors.name ? 'name-error' : undefined}
              />
              {errors.name && (
                <p id="name-error" className="text-red-600 text-sm mt-1">
                  {errors.name}
                </p>
              )}
            </div>

            {/* Contact Field */}
            <div>
              <label htmlFor="contact" className="block mb-2 font-semibold text-slate-900">
                Phone or Email <span className="text-red-500" aria-label="required">*</span>
              </label>
              <input
                type="text"
                id="contact"
                name="contact"
                value={formData.contact}
                onChange={handleChange}
                placeholder="07123 456789 or your@email.com"
                className={`w-full border rounded-xl px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-slate-900 ${
                  errors.contact
                    ? 'border-red-500 bg-red-50'
                    : 'border-slate-300 bg-white'
                }`}
                aria-invalid={!!errors.contact}
                aria-describedby={errors.contact ? 'contact-error' : undefined}
              />
              {errors.contact && (
                <p id="contact-error" className="text-red-600 text-sm mt-1">
                  {errors.contact}
                </p>
              )}
            </div>

            {/* Message Field */}
            <div>
              <label htmlFor="message" className="block mb-2 font-semibold text-slate-900">
                Message <span className="text-red-500" aria-label="required">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell us what you need cleaned (e.g., driveway, patio, gutters, etc.)"
                className={`w-full border rounded-xl px-4 py-3 transition focus:outline-none focus:ring-2 focus:ring-slate-900 ${
                  errors.message
                    ? 'border-red-500 bg-red-50'
                    : 'border-slate-300 bg-white'
                }`}
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? 'message-error' : undefined}
              />
              {errors.message && (
                <p id="message-error" className="text-red-600 text-sm mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold text-lg hover:bg-slate-700 transition disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-2 focus:ring-slate-900 focus:ring-offset-2"
              aria-busy={isSubmitting}
            >
              {isSubmitting ? 'Sending...' : 'Request Quote'}
            </button>

            <p className="text-slate-600 text-sm text-center">
              We'll respond within 24 hours during business hours (3pm–9pm daily).
            </p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-950 text-slate-400 py-8 px-6 text-center">
        <p>© 2026 CleanSlate Exterior Care. All rights reserved.</p>
      </footer>
    </div>
  );
}