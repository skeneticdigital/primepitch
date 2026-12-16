import { useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Shield } from 'lucide-react';
import { CONTACT_CONFIG, SITE_CONFIG } from '../../config/siteConfig';
import { AREA_OF_INTEREST_OPTIONS } from '../../data/services';
import { Button } from '../ui/Button';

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

  const inputBaseClass =
    'mt-2 block w-full border bg-white px-4 py-3 text-sm text-[#101D35] placeholder-[#203D65]/70 transition-colors focus:border-[#203D65] focus:outline-none';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {status === 'success' && (
        <div
          role="status"
          className="flex items-start gap-3 border border-[#203D65] bg-[#203D65]/5 p-5 text-sm text-[#101D35]"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#203D65]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#101D35]">Enquiry Received</p>
            <p className="mt-1 text-[#101D35]/80">
              Thank you for contacting Prime Pitch Consulting. Our team will review your enquiry
              and determine the appropriate next steps.
            </p>
          </div>
        </div>
      )}

      {(status === 'error' || status === 'unconfigured') && (
        <div
          role="alert"
          className="flex items-start gap-3 border border-[#C5A36A] bg-[#C5A36A]/5 p-5 text-sm text-[#101D35]"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C5A36A]" aria-hidden="true" />
          <div>
            <p className="font-semibold text-[#101D35]">
              {status === 'unconfigured'
                ? 'Submission Endpoint Pending Configuration'
                : 'Submission Unsuccessful'}
            </p>
            <p className="mt-1 text-[#101D35]/80">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="fullName"
            className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
          >
            Full Name <span className="text-[#C5A36A]">*</span>
          </label>
          <input
            id="fullName"
            name="fullName"
            type="text"
            autoComplete="name"
            required
            value={values.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            placeholder="Enter your full name"
            className={`${inputBaseClass} ${errors.fullName ? 'border-[#C5A36A]' : 'border-[#101D35]/15'}`}
          />
          {errors.fullName && (
            <p id="fullName-error" className="mt-1.5 text-xs text-[#C5A36A]">
              {errors.fullName}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="businessEmail"
            className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
          >
            Business Email <span className="text-[#C5A36A]">*</span>
          </label>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            autoComplete="email"
            required
            value={values.businessEmail}
            onChange={(e) => handleChange('businessEmail', e.target.value)}
            aria-invalid={Boolean(errors.businessEmail)}
            aria-describedby={errors.businessEmail ? 'businessEmail-error' : undefined}
            placeholder="name@organisation.com"
            className={`${inputBaseClass} ${errors.businessEmail ? 'border-[#C5A36A]' : 'border-[#101D35]/15'}`}
          />
          {errors.businessEmail && (
            <p id="businessEmail-error" className="mt-1.5 text-xs text-[#C5A36A]">
              {errors.businessEmail}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contactNumber"
            className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
          >
            Contact Number <span className="text-[#C5A36A]">*</span>
          </label>
          <input
            id="contactNumber"
            name="contactNumber"
            type="tel"
            autoComplete="tel"
            required
            value={values.contactNumber}
            onChange={(e) => handleChange('contactNumber', e.target.value)}
            aria-invalid={Boolean(errors.contactNumber)}
            aria-describedby={errors.contactNumber ? 'contactNumber-error' : undefined}
            placeholder="+91 / International format"
            className={`${inputBaseClass} ${errors.contactNumber ? 'border-[#C5A36A]' : 'border-[#101D35]/15'}`}
          />
          {errors.contactNumber && (
            <p id="contactNumber-error" className="mt-1.5 text-xs text-[#C5A36A]">
              {errors.contactNumber}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="company"
            className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
          >
            Company / Organisation <span className="text-[#C5A36A]">*</span>
          </label>
          <input
            id="company"
            name="company"
            type="text"
            autoComplete="organization"
            required
            value={values.company}
            onChange={(e) => handleChange('company', e.target.value)}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'company-error' : undefined}
            placeholder="Organisation name"
            className={`${inputBaseClass} ${errors.company ? 'border-[#C5A36A]' : 'border-[#101D35]/15'}`}
          />
          {errors.company && (
            <p id="company-error" className="mt-1.5 text-xs text-[#C5A36A]">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label
            htmlFor="designation"
            className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
          >
            Designation <span className="text-[#C5A36A]">*</span>
          </label>
          <input
            id="designation"
            name="designation"
            type="text"
            autoComplete="organization-title"
            required
            value={values.designation}
            onChange={(e) => handleChange('designation', e.target.value)}
            aria-invalid={Boolean(errors.designation)}
            aria-describedby={errors.designation ? 'designation-error' : undefined}
            placeholder="Your role or title"
            className={`${inputBaseClass} ${errors.designation ? 'border-[#C5A36A]' : 'border-[#101D35]/15'}`}
          />
          {errors.designation && (
            <p id="designation-error" className="mt-1.5 text-xs text-[#C5A36A]">
              {errors.designation}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="areaOfInterest"
            className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
          >
            Area of Interest <span className="text-[#C5A36A]">*</span>
          </label>
          <select
            id="areaOfInterest"
            name="areaOfInterest"
            required
            value={values.areaOfInterest}
            onChange={(e) => handleChange('areaOfInterest', e.target.value)}
            aria-invalid={Boolean(errors.areaOfInterest)}
            aria-describedby={errors.areaOfInterest ? 'areaOfInterest-error' : undefined}
            className={`${inputBaseClass} ${errors.areaOfInterest ? 'border-[#C5A36A]' : 'border-[#101D35]/15'}`}
          >
            <option value="">Select an area of interest</option>
            {AREA_OF_INTEREST_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {errors.areaOfInterest && (
            <p id="areaOfInterest-error" className="mt-1.5 text-xs text-[#C5A36A]">
              {errors.areaOfInterest}
            </p>
          )}
        </div>
      </div>

      <div>
        <label
          htmlFor="requirementDescription"
          className="block text-xs font-semibold tracking-[0.12em] text-[#101D35] uppercase"
        >
          Brief Description of Requirement <span className="text-[#C5A36A]">*</span>
        </label>
        <textarea
          id="requirementDescription"
          name="requirementDescription"
          rows={5}
          required
          value={values.requirementDescription}
          onChange={(e) => handleChange('requirementDescription', e.target.value)}
          aria-invalid={Boolean(errors.requirementDescription)}
          aria-describedby={
            errors.requirementDescription ? 'requirementDescription-error' : undefined
          }
          placeholder="Share a brief overview of your business objectives, timeline or key challenges..."
          className={`${inputBaseClass} resize-y ${
            errors.requirementDescription ? 'border-[#C5A36A]' : 'border-[#101D35]/15'
          }`}
        />
        {errors.requirementDescription && (
          <p id="requirementDescription-error" className="mt-1.5 text-xs text-[#C5A36A]">
            {errors.requirementDescription}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center">
        <Button type="submit" variant="primary" size="lg" disabled={status === 'submitting'}>
          {status === 'submitting' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Submitting Enquiry...</span>
            </>
          ) : (
            <span>Submit Enquiry</span>
          )}
        </Button>

        {CONTACT_CONFIG.consultationBookingUrl ? (
          <Button href={CONTACT_CONFIG.consultationBookingUrl} variant="outline-dark" size="lg">
            Schedule an Executive Consultation
          </Button>
        ) : (
          <Button
            type="button"
            variant="outline-dark"
            size="lg"
            onClick={() => {
              const el = document.getElementById('consultation-booking-info');
              el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
          >
            Schedule an Executive Consultation
          </Button>
        )}
      </div>

      <div className="flex items-center gap-2.5 border-t border-[#101D35]/15 pt-5 text-xs text-[#203D65]">
        <Shield className="h-4 w-4 shrink-0 text-[#203D65]" aria-hidden="true" />
        <span>{SITE_CONFIG.confidentialityStatement}</span>
      </div>
    </form>
  );
}
