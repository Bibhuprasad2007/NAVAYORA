import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildInquiryPayload,
  filterConceptProjects,
  validateInquiryForm,
} from './inquiry';
import { CONCEPT_PROJECTS } from '../data/agencyData';

test('validateInquiryForm rejects empty required fields', () => {
  const result = validateInquiryForm({
    fullName: '',
    email: '',
    companyName: '',
    serviceRequired: '',
    projectDetails: '',
  });

  assert.equal(result.isValid, false);
  assert.ok(result.errors.fullName);
  assert.ok(result.errors.email);
  assert.ok(result.errors.serviceRequired);
  assert.ok(result.errors.projectDetails);
});

test('validateInquiryForm rejects invalid email and short project details', () => {
  const result = validateInquiryForm({
    fullName: 'Aarav Mehta',
    email: 'invalid-email',
    companyName: 'Studio North',
    serviceRequired: 'Website Design',
    projectDetails: 'Need a site',
  });

  assert.equal(result.isValid, false);
  assert.equal(result.errors.fullName, undefined);
  assert.ok(result.errors.email);
  assert.ok(result.errors.projectDetails);
});

test('validateInquiryForm passes with valid fields and optional company omitted', () => {
  const result = validateInquiryForm({
    fullName: 'Elena Vance',
    email: 'elena@example.com',
    companyName: '',
    serviceRequired: 'E-commerce Development',
    projectDetails: 'We are launching a new storefront and need custom product pages and checkout UX.',
  });

  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});
});

test('buildInquiryPayload trims inputs and normalizes optional fields', () => {
  const fixedDate = new Date('2026-12-10T10:00:00.000Z');
  const payload = buildInquiryPayload(
    {
      fullName: '  Rohan Sharma  ',
      email: '  Rohan@Example.COM ',
      companyName: '   ',
      serviceRequired: 'Website Redesign',
      projectDetails: '  Redesigning our corporate site for better mobile speed and clarity.  ',
      selectedPackage: 'Professional',
    },
    fixedDate
  );

  assert.deepEqual(payload, {
    fullName: 'Rohan Sharma',
    email: 'rohan@example.com',
    companyName: null,
    serviceRequired: 'Website Redesign',
    selectedPackage: 'Professional',
    projectDetails: 'Redesigning our corporate site for better mobile speed and clarity.',
    submittedAtIso: '2026-12-10T10:00:00.000Z',
  });
});

test('filterConceptProjects returns all or category-specific concept items', () => {
  assert.equal(filterConceptProjects(CONCEPT_PROJECTS, 'all').length, 4);
  const saasOnly = filterConceptProjects(CONCEPT_PROJECTS, 'saas');
  assert.equal(saasOnly.length, 1);
  assert.equal(saasOnly[0].id, 'modern-saas-website');
});
