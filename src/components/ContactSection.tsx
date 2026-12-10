import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Globe2, Mail, MapPin, RotateCcw, Send, X } from 'lucide-react';
import { SERVICES } from '../data/agencyData';
import {
  buildInquiryPayload,
  validateInquiryForm,
  type InquiryFieldErrors,
  type InquiryFormData,
  type PreparedInquiryPayload,
} from '../utils/inquiry';

interface ContactSectionProps {
  preselectedService: string;
  preselectedPackage: string;
  onClearPreselection: () => void;
}

const SERVICE_OPTIONS = [
  ...SERVICES.map((s) => s.title),
  'Custom Web Solution / Not Sure Yet',
];

export function ContactSection({
  preselectedService,
  preselectedPackage,
  onClearPreselection,
}: ContactSectionProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    fullName: '',
    email: '',
    companyName: '',
    serviceRequired: preselectedService || 'Website Design',
    projectDetails: '',
    selectedPackage: preselectedPackage,
  });

  const [errors, setErrors] = useState<InquiryFieldErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<PreparedInquiryPayload | null>(null);

  useEffect(() => {
    if (preselectedService || preselectedPackage) {
      setFormData((prev) => ({
        ...prev,
        serviceRequired: preselectedService || prev.serviceRequired,
        selectedPackage: preselectedPackage || prev.selectedPackage,
      }));
      setSubmittedPayload(null);
    }
  }, [preselectedService, preselectedPackage]);

  const updateField = <K extends keyof InquiryFormData>(key: K, value: InquiryFormData[K]) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateInquiryForm(formData);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const payload = buildInquiryPayload(formData);
    setErrors({});
    setSubmittedPayload(payload);
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
    setFormData({
      fullName: '',
      email: '',
      companyName: '',
      serviceRequired: 'Website Design',
      projectDetails: '',
      selectedPackage: '',
    });
    onClearPreselection();
  };

  return (
    <section id="contact" className="border-b border-white/[0.06] bg-[#11111C]/40 py-20 sm:py-28">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: Heading & Honest Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-[#60A5FA]">
              Start a Conversation
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Let&apos;s Build Something Great Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#A1A1AA]">
              Have a project in mind? Tell us about it and let&apos;s create something extraordinary.
            </p>

            <div className="mt-10 space-y-5 border-t border-white/[0.08] pt-8">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11111C]">
                  <Mail className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#A1A1AA]">
                    Email
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    [Your Business Email]
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11111C]">
                  <MapPin className="h-4 w-4 text-[#3B82F6]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#A1A1AA]">
                    Location
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    India | Working Worldwide
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#11111C]">
                  <Globe2 className="h-4 w-4 text-[#8B5CF6]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#A1A1AA]">
                    Client Regions
                  </p>
                  <p className="mt-1 text-sm sm:text-base font-medium text-white">
                    Serving Startups &amp; Businesses in India and the USA
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.08] bg-[#11111C] p-6 sm:p-8">
              {submittedPayload ? (
                <div role="status" className="space-y-6">
                  <div className="flex items-start gap-3.5">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#3B82F6]" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        Project Inquiry Prepared
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#A1A1AA]">
                        Thank you, {submittedPayload.fullName}. Your inquiry passed validation and is structured below. Connect this form handler to your live backend or email API endpoint before launch to transmit submissions.
                      </p>
                    </div>
                  </div>

                  <dl className="divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#080810] px-5 py-2 text-sm">
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#A1A1AA]">Full Name</dt>
                      <dd className="font-medium text-white">{submittedPayload.fullName}</dd>
                    </div>
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#A1A1AA]">Email Address</dt>
                      <dd className="font-medium text-white">{submittedPayload.email}</dd>
                    </div>
                    {submittedPayload.companyName && (
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                        <dt className="text-[#A1A1AA]">Company / Business</dt>
                        <dd className="font-medium text-white">{submittedPayload.companyName}</dd>
                      </div>
                    )}
                    <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                      <dt className="text-[#A1A1AA]">Service Required</dt>
                      <dd className="font-medium text-white">{submittedPayload.serviceRequired}</dd>
                    </div>
                    {submittedPayload.selectedPackage && (
                      <div className="flex flex-col gap-1 py-3 sm:flex-row sm:justify-between">
                        <dt className="text-[#A1A1AA]">Selected Package</dt>
                        <dd className="font-medium text-[#A78BFA]">{submittedPayload.selectedPackage}</dd>
                      </div>
                    )}
                    <div className="py-3">
                      <dt className="text-[#A1A1AA]">Project Details</dt>
                      <dd className="mt-1.5 leading-relaxed text-white">
                        {submittedPayload.projectDetails}
                      </dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSubmittedPayload(null)}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-white/15 bg-[#080810] px-4 py-2 text-sm font-medium text-white transition-colors hover:border-[#8B5CF6]/60 cursor-pointer"
                    >
                      <span>Edit Inquiry</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[42px] items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
                    >
                      <RotateCcw className="h-4 w-4" aria-hidden="true" />
                      <span>Start Fresh</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form noValidate onSubmit={handleSubmit} className="space-y-5">
                  {formData.selectedPackage && (
                    <div className="flex items-center justify-between gap-3 rounded-xl border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 px-4 py-3 text-sm">
                      <span className="text-white">
                        Selected package: <strong className="font-semibold text-[#A78BFA]">{formData.selectedPackage}</strong>
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          updateField('selectedPackage', '');
                          onClearPreselection();
                        }}
                        aria-label="Clear selected package"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md text-[#A1A1AA] transition-colors hover:text-white cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="fullName" className="block text-sm font-medium text-white">
                        Full Name <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        value={formData.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                        placeholder="Your full name"
                        className={`mt-2 w-full rounded-lg border bg-[#080810] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] ${
                          errors.fullName ? 'border-rose-400' : 'border-white/15 focus:border-[#8B5CF6]'
                        }`}
                      />
                      {errors.fullName && (
                        <p id="fullName-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-white">
                        Email Address <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={formData.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        placeholder="you@company.com"
                        className={`mt-2 w-full rounded-lg border bg-[#080810] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] ${
                          errors.email ? 'border-rose-400' : 'border-white/15 focus:border-[#8B5CF6]'
                        }`}
                      />
                      {errors.email && (
                        <p id="email-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="companyName" className="block text-sm font-medium text-white">
                        Company / Business Name <span className="text-xs font-normal text-[#A1A1AA]">(optional)</span>
                      </label>
                      <input
                        id="companyName"
                        name="companyName"
                        type="text"
                        autoComplete="organization"
                        value={formData.companyName}
                        onChange={(e) => updateField('companyName', e.target.value)}
                        placeholder="Company or studio name"
                        className="mt-2 w-full rounded-lg border border-white/15 bg-[#080810] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/60 transition-colors focus:border-[#8B5CF6] focus:outline-none focus:ring-2 focus:ring-[#8B5CF6]"
                      />
                    </div>

                    <div>
                      <label htmlFor="serviceRequired" className="block text-sm font-medium text-white">
                        Service Required <span className="text-[#8B5CF6]">*</span>
                      </label>
                      <select
                        id="serviceRequired"
                        name="serviceRequired"
                        required
                        value={formData.serviceRequired}
                        onChange={(e) => updateField('serviceRequired', e.target.value)}
                        aria-invalid={Boolean(errors.serviceRequired)}
                        aria-describedby={errors.serviceRequired ? 'serviceRequired-error' : undefined}
                        className={`mt-2 w-full rounded-lg border bg-[#080810] px-4 py-3 text-sm text-white transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] ${
                          errors.serviceRequired ? 'border-rose-400' : 'border-white/15 focus:border-[#8B5CF6]'
                        }`}
                      >
                        <option value="">Select a service</option>
                        {SERVICE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.serviceRequired && (
                        <p id="serviceRequired-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                          {errors.serviceRequired}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label htmlFor="projectDetails" className="block text-sm font-medium text-white">
                      Project Details <span className="text-[#8B5CF6]">*</span>
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      required
                      value={formData.projectDetails}
                      onChange={(e) => updateField('projectDetails', e.target.value)}
                      aria-invalid={Boolean(errors.projectDetails)}
                      aria-describedby={errors.projectDetails ? 'projectDetails-error' : undefined}
                      placeholder="Share your goals, target audience, timeline, or any specific features you have in mind..."
                      className={`mt-2 w-full rounded-lg border bg-[#080810] px-4 py-3 text-sm text-white placeholder:text-[#A1A1AA]/60 transition-colors focus:outline-none focus:ring-2 focus:ring-[#8B5CF6] ${
                        errors.projectDetails ? 'border-rose-400' : 'border-white/15 focus:border-[#8B5CF6]'
                      }`}
                    />
                    {errors.projectDetails && (
                      <p id="projectDetails-error" role="alert" className="mt-1.5 text-xs text-rose-400">
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-[#8B5CF6] to-[#3B82F6] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all duration-200 hover:brightness-110 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#11111C]"
                    >
                      <span>Submit Project Inquiry</span>
                      <Send className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
