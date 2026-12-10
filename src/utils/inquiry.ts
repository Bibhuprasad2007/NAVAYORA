import type { ConceptCategory, ConceptProject } from '../data/agencyData';

export interface InquiryFormData {
  fullName: string;
  email: string;
  companyName: string;
  serviceRequired: string;
  projectDetails: string;
  selectedPackage?: string;
}

export type InquiryFieldErrors = Partial<Record<keyof InquiryFormData, string>>;

export interface InquiryValidationResult {
  isValid: boolean;
  errors: InquiryFieldErrors;
}

export interface PreparedInquiryPayload {
  fullName: string;
  email: string;
  companyName: string | null;
  serviceRequired: string;
  selectedPackage: string | null;
  projectDetails: string;
  submittedAtIso: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateInquiryForm(data: InquiryFormData): InquiryValidationResult {
  const errors: InquiryFieldErrors = {};

  const fullName = data.fullName.trim();
  const email = data.email.trim();
  const serviceRequired = data.serviceRequired.trim();
  const projectDetails = data.projectDetails.trim();

  if (!fullName) {
    errors.fullName = 'Please enter your full name.';
  } else if (fullName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!serviceRequired) {
    errors.serviceRequired = 'Please select the service you need.';
  }

  if (!projectDetails) {
    errors.projectDetails = 'Please share a brief overview of your project.';
  } else if (projectDetails.length < 20) {
    errors.projectDetails = 'Please provide at least 20 characters about your project goals.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
}

export function buildInquiryPayload(
  data: InquiryFormData,
  now: Date = new Date()
): PreparedInquiryPayload {
  const trimmedCompany = data.companyName.trim();
  const trimmedPackage = data.selectedPackage?.trim() ?? '';

  return {
    fullName: data.fullName.trim(),
    email: data.email.trim().toLowerCase(),
    companyName: trimmedCompany.length > 0 ? trimmedCompany : null,
    serviceRequired: data.serviceRequired.trim(),
    selectedPackage: trimmedPackage.length > 0 ? trimmedPackage : null,
    projectDetails: data.projectDetails.trim(),
    submittedAtIso: now.toISOString(),
  };
}

export function filterConceptProjects(
  projects: ConceptProject[],
  category: ConceptCategory
): ConceptProject[] {
  if (category === 'all') {
    return projects;
  }
  return projects.filter((project) => project.category === category);
}
