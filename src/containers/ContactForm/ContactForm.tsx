'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { PhoneInput } from 'react-international-phone';
import 'react-international-phone/style.css';
import './ContactForm.css';

const MESSAGE_LIMIT = 500;

// Rounded border that darkens while the field (or anything inside it) has focus
const frameClass =
  'border-ink/15 focus-within:border-ink rounded-lg border transition-colors';
// Single-line text fields
const fieldClass = `${frameClass} placeholder:text-ink/50 h-12 w-full bg-transparent px-4 text-sm outline-none`;

// Tomorrow in the visitor's time zone, as YYYY-MM-DD for <input type="date">.
// We confirm each call within 24 hours, so today is too soon.
const tomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export function ContactForm() {
  const [messageLength, setMessageLength] = useState(0);
  // Full number in international (E.164) format, e.g. "+919876543210"
  const [phone, setPhone] = useState('');
  const dateRef = useRef<HTMLInputElement>(null);

  // The earliest date is set in the browser: the static HTML is built once,
  // so a date rendered at build time would go stale
  useEffect(() => {
    if (dateRef.current) dateRef.current.min = tomorrow();
  }, []);

  // Static export has no server: hook a form service (e.g. Web3Forms) in here
  const onSubmit = (e: FormEvent<HTMLFormElement>) => e.preventDefault();

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-2 gap-3 lg:gap-4">
      <input
        name="name"
        aria-label="Your Name"
        placeholder="Your Name *"
        autoComplete="name"
        required
        className={fieldClass}
      />
      <input
        type="email"
        name="email"
        aria-label="Email (optional)"
        placeholder="Email"
        autoComplete="email"
        className={fieldClass}
      />

      {/* One wide row: flag and country menu, dial code, then the number,
          formatted as it is typed. The dial code sits outside the text box,
          so "required" still catches an empty number. */}
      <div className={`contact-phone ${frameClass} col-span-2 h-12`}>
        <PhoneInput
          defaultCountry="in"
          disableDialCodeAndPrefix
          showDisabledDialCodeAndPrefix
          onChange={(value, { inputValue }) =>
            setPhone(inputValue ? value : '')
          }
          placeholder="Mobile Number *"
          required
          className="h-full w-full"
          inputProps={{
            'aria-label': 'Mobile Number',
            autoComplete: 'tel-national',
            pattern: '(\\D*\\d){6,}\\D*',
            title: 'Enter at least 6 digits',
          }}
          countrySelectorStyleProps={{
            dropdownStyleProps: { className: 'scrollbar-thin' },
          }}
        />
        {/* Submits the number in international format, dial code included */}
        <input type="hidden" name="phone" value={phone} />
      </div>

      <label
        className={`${frameClass} col-span-2 flex h-12 items-center gap-3 px-4 text-sm`}
      >
        <span className="text-ink/50 shrink-0">Call date *</span>
        <input
          ref={dateRef}
          type="date"
          name="call_date"
          required
          className="min-w-0 flex-1 cursor-pointer bg-transparent outline-none"
        />
      </label>

      <div className={`${frameClass} col-span-2 px-4 pt-3 pb-2`}>
        <label htmlFor="message" className="text-ink/70 block text-sm">
          Tell us about your project *
        </label>
        <textarea
          id="message"
          name="message"
          rows={2}
          maxLength={MESSAGE_LIMIT}
          required
          placeholder="What are you trying to build? Any specific requirements?"
          onChange={(e) => setMessageLength(e.target.value.length)}
          className="placeholder:text-ink/50 mt-1 block w-full resize-none bg-transparent text-sm outline-none"
        />
        <p className="text-ink/50 text-right text-xs">
          {messageLength}/{MESSAGE_LIMIT}
        </p>
      </div>

      <button
        type="submit"
        className="bg-ink text-cream col-span-2 flex h-12 cursor-pointer items-center justify-center gap-2 rounded-full text-sm font-medium transition-opacity hover:opacity-80"
      >
        Request a call
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="size-4 fill-none stroke-current"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M7 17L17 7M8 7h9v9" />
        </svg>
      </button>

      <p className="text-ink/60 col-span-2 flex items-center justify-center gap-2 text-xs">
        <svg aria-hidden viewBox="0 0 24 24" className="size-3.5 fill-current">
          <path d="M17 9V7A5 5 0 0 0 7 7v2a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2zM9 7a3 3 0 0 1 6 0v2H9z" />
        </svg>
        We respect your privacy. Your information is safe with us.
      </p>
    </form>
  );
}
