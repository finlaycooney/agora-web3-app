import { z } from 'zod';

// Company enquiry form contract, shared by the form and the API route.
export const ENQUIRY_LIMITS = Object.freeze({
    name: 120,
    email: 254,
    company: 160,
    message: 3000,
});

export const companyEnquirySchema = z.object({
    name: z.string().trim().min(1, 'Please enter your name.').max(ENQUIRY_LIMITS.name),
    email: z.string().trim().max(ENQUIRY_LIMITS.email)
        .email('Please enter a valid email address.'),
    company: z.string().trim().min(1, 'Please enter your company.').max(ENQUIRY_LIMITS.company),
    message: z.string().trim().min(1, 'Tell us briefly who you are hiring.')
        .max(ENQUIRY_LIMITS.message),
});

export function validateCompanyEnquiry(input) {
    const result = companyEnquirySchema.safeParse(input ?? {});
    if (result.success) return { ok: true, data: result.data, errors: {} };
    const errors = {};
    for (const issue of result.error.issues) {
        const field = issue.path[0];
        if (typeof field === 'string' && !errors[field]) errors[field] = issue.message;
    }
    return { ok: false, data: null, errors };
}

// Plain-text email body. Values are the submitter's own words and go only to
// Agora's inbox, never to analytics.
export function enquiryEmailText({ name, email, company, message }, { sourcePage } = {}) {
    return [
        'New company enquiry from agora4.xyz',
        '',
        `Name: ${name}`,
        `Email: ${email}`,
        `Company: ${company}`,
        sourcePage ? `Page: ${sourcePage}` : null,
        '',
        'Who they are hiring:',
        message,
    ].filter((line) => line !== null).join('\n');
}
