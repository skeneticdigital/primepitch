import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  ChevronsRight,
  Loader2,
  Mail,
  Phone,
  Shield,
  User,
} from 'lucide-react';
import { CONTACT_CONFIG, SITE_CONFIG } from '../../config/siteConfig';
import { AREA_OF_INTEREST_OPTIONS } from '../../data/services';

interface FormValues {
  fullName: string;
  businessEmail: string;
  contactNumber: string;
  company: string;
  designation: string;
  areaOfInterest: string;
  requirementDescription: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unconfigured';

const INITIAL_VALUES: FormValues = {
  fullName: '',
  businessEmail: '',
  contactNumber: '',
  company: '',
  designation: '',
  areaOfInterest: '',
  requirementDescription: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+]?[\d\s().-]{7,20}$/;

interface ContactFormProps {
  defaultAreaOfInterest?: string;
}

export function ContactForm({ defaultAreaOfInterest = '' }: ContactFormProps) {
  const [values, setValues] = useState<FormValues>({
    ...INITIAL_VALUES,
    areaOfInterest: defaultAreaOfInterest,
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<SubmissionStatus>('idle');
  const [serverMessage, setServerMessage] = useState('');

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!data.fullName.trim()) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!data.businessEmail.trim()) {
      nextErrors.businessEmail = 'Please enter your business email address.';
    } else if (!EMAIL_REGEX.test(data.businessEmail.trim())) {
      nextErrors.businessEmail = 'Please enter a valid business email address.';
    }
    if (!data.contactNumber.trim()) {
      nextErrors.contactNumber = 'Please enter your contact number.';
    } else if (!PHONE_REGEX.test(data.contactNumber.trim())) {
      nextErrors.contactNumber = 'Please enter a valid phone number (7–20 digits).';
    }
    if (!data.company.trim()) {
      nextErrors.company = 'Please enter your company or organisation name.';
    }
    if (!data.designation.trim()) {
      nextErrors.designation = 'Please enter your designation.';
    }
    if (!data.areaOfInterest) {
      nextErrors.areaOfInterest = 'Please select an area of interest.';
    }
    if (!data.requirementDescription.trim()) {
      nextErrors.requirementDescription = 'Please provide a brief description of your requirement.';
    } else if (data.requirementDescription.trim().length < 20) {
      nextErrors.requirementDescription =
        'Please provide at least 20 characters so our team can understand your objectives.';
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
    if (status === 'error' || status === 'unconfigured') {
      setStatus('idle');
      setServerMessage('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    if (!CONTACT_CONFIG.enquiryApiUrl) {
      setStatus('unconfigured');
      setServerMessage(
        'Enquiry submission endpoint is pending production configuration (VITE_ENQUIRY_API_URL). Your details have been validated locally, and no data was transmitted.'
      );
      return;
    }

    setStatus('submitting');
    setServerMessage('');

    try {
      const response = await fetch(CONTACT_CONFIG.enquiryApiUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          businessEmail: values.businessEmail.trim(),
          contactNumber: values.contactNumber.trim(),
          company: values.company.trim(),
          designation: values.designation.trim(),
          areaOfInterest: values.areaOfInterest,
          requirementDescription: values.requirementDescription.trim(),
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }

      setStatus('success');
      setValues(INITIAL_VALUES);
      setErrors({});
    } catch {
      setStatus('error');
      setServerMessage(
        'We were unable to submit your enquiry at this time. Please check your connection and try again.'
      );
    }
  };

  const inputClass = (hasError: boolean) =>
    `block w-full rounded-lg border bg-white py-3 pr-4 pl-10 text-sm text-[#202735] placeholder-[#202735]/40 transition-colors focus:border-[#5366A8] focus:outline-none ${
      hasError ? 'border-[#FF5C07]' : 'border-[#202735]/20'
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-[#5366A8] bg-[#5366A8]/5 p-4 text-sm text-[#202735]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5366A8]" aria-hidden="true" />
          <div>
            <p className="font-semibold">Enquiry Received</p>
            <p className="mt-1 text-xs text-[#202735]/80">
              Thank you for contacting Prime Pitch Consulting. Our team will review your enquiry
              and determine the appropriate next steps.
            </p>
          </div>
        </div>
      )}

      {(status === 'error' || status === 'unconfigured') && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-[#FF5C07] bg-[#FF5C07]/5 p-4 text-sm text-[#202735]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF5C07]" aria-hidden="true" />
          <div>
            <p className="font-semibold">
              {status === 'unconfigured'
                ? 'Submission Endpoint Pending Configuration'
                : 'Submission Unsuccessful'}
            </p>
            <p className="mt-1 text-xs text-[#202735]/80">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label htmlFor="fullName" className="block text-xs font-medium text-[#202735]">
            Full Name <span className="text-[#FF5C07]">*</span>
          </label>
          <div className="relative mt-1.5">
            <User
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#202735]/40"
              aria-hidden="true"
            />
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={(e) => handleChange('fullName', e.target.value)}
              placeholder="Your full name"
              className={inputClass(Boolean(errors.fullName))}
            />
          </div>
          {errors.fullName && <p className="mt-1 text-xs text-[#FF5C07]">{errors.fullName}</p>}
        </div>

        {/* Business Email */}
        <div>
          <label htmlFor="businessEmail" className="block text-xs font-medium text-[#202735]">
            Business Email <span className="text-[#FF5C07]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Mail
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#202735]/40"
              aria-hidden="true"
            />
            <input
              id="businessEmail"
              name="businessEmail"
              type="email"
              autoComplete="email"
              required
              value={values.businessEmail}
              onChange={(e) => handleChange('businessEmail', e.target.value)}
              placeholder="name@organisation.com"
              className={inputClass(Boolean(errors.businessEmail))}
            />
          </div>
          {errors.businessEmail && (
            <p className="mt-1 text-xs text-[#FF5C07]">{errors.businessEmail}</p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Phone Number */}
        <div>
          <label htmlFor="contactNumber" className="block text-xs font-medium text-[#202735]">
            Phone Number <span className="text-[#FF5C07]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Phone
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#202735]/40"
              aria-hidden="true"
            />
            <input
              id="contactNumber"
              name="contactNumber"
              type="tel"
              autoComplete="tel"
              required
              value={values.contactNumber}
              onChange={(e) => handleChange('contactNumber', e.target.value)}
              placeholder="+91 00000 00000"
              className={inputClass(Boolean(errors.contactNumber))}
            />
          </div>
          {errors.contactNumber && (
            <p className="mt-1 text-xs text-[#FF5C07]">{errors.contactNumber}</p>
          )}
        </div>

        {/* Company / Organisation */}
        <div>
          <label htmlFor="company" className="block text-xs font-medium text-[#202735]">
            Company / Organisation <span className="text-[#FF5C07]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Building2
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#202735]/40"
              aria-hidden="true"
            />
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              required
              value={values.company}
              onChange={(e) => handleChange('company', e.target.value)}
              placeholder="Organisation name"
              className={inputClass(Boolean(errors.company))}
            />
          </div>
          {errors.company && <p className="mt-1 text-xs text-[#FF5C07]">{errors.company}</p>}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Designation */}
        <div>
          <label htmlFor="designation" className="block text-xs font-medium text-[#202735]">
            Designation <span className="text-[#FF5C07]">*</span>
          </label>
          <div className="relative mt-1.5">
            <Briefcase
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#202735]/40"
              aria-hidden="true"
            />
            <input
              id="designation"
              name="designation"
              type="text"
              autoComplete="organization-title"
              required
              value={values.designation}
              onChange={(e) => handleChange('designation', e.target.value)}
              placeholder="Your role or title"
              className={inputClass(Boolean(errors.designation))}
            />
          </div>
          {errors.designation && (
            <p className="mt-1 text-xs text-[#FF5C07]">{errors.designation}</p>
          )}
        </div>

        {/* Area of Interest */}
        <div>
          <label htmlFor="areaOfInterest" className="block text-xs font-medium text-[#202735]">
            Area of Interest <span className="text-[#FF5C07]">*</span>
          </label>
          <select
            id="areaOfInterest"
            name="areaOfInterest"
            required
            value={values.areaOfInterest}
            onChange={(e) => handleChange('areaOfInterest', e.target.value)}
            className={`mt-1.5 block w-full rounded-lg border bg-white px-4 py-3 text-sm text-[#202735] transition-colors focus:border-[#5366A8] focus:outline-none ${
              errors.areaOfInterest ? 'border-[#FF5C07]' : 'border-[#202735]/20'
            }`}
          >
            <option value="">Select an area of interest</option>
            {AREA_OF_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.areaOfInterest && (
            <p className="mt-1 text-xs text-[#FF5C07]">{errors.areaOfInterest}</p>
          )}
        </div>
      </div>

      {/* How can we help? */}
      <div>
        <label
          htmlFor="requirementDescription"
          className="block text-xs font-medium text-[#202735]"
        >
          How can we help? <span className="text-[#FF5C07]">*</span>
        </label>
        <textarea
          id="requirementDescription"
          name="requirementDescription"
          rows={4}
          required
          value={values.requirementDescription}
          onChange={(e) => handleChange('requirementDescription', e.target.value)}
          placeholder="Type your message here..."
          className={`mt-1.5 block w-full resize-y rounded-lg border bg-white p-4 text-sm text-[#202735] placeholder-[#202735]/40 transition-colors focus:border-[#5366A8] focus:outline-none ${
            errors.requirementDescription ? 'border-[#FF5C07]' : 'border-[#202735]/20'
          }`}
        />
        {errors.requirementDescription && (
          <p className="mt-1 text-xs text-[#FF5C07]">{errors.requirementDescription}</p>
        )}
      </div>

      {/* Submit CTA matching screenshot style */}
      <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
        <button
          type="submit"
          disabled={status === 'submitting'}
          className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#FF5C07] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#e55000] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Get in touch</span>
              <ChevronsRight className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>

        <div className="flex items-center gap-2 text-xs text-[#5366A8]">
          <Shield className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{SITE_CONFIG.confidentialityStatement}</span>
        </div>
      </div>
    </form>
  );
}
