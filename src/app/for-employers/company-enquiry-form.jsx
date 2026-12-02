'use client';

import { useRef, useState } from 'react';
import { track, currentPath } from '@/lib/analytics';
import { ENQUIRY_LIMITS, validateCompanyEnquiry } from '@/lib/company-enquiry';

const EMPTY = { name: '', email: '', company: '', message: '' };

// Minimal company enquiry form. Submissions are emailed to Agora (see
// /api/company-enquiry). Only the event names and the page path go to
// analytics, never what the visitor typed.
export default function CompanyEnquiryForm() {
    const [values, setValues] = useState(EMPTY);
    const [website, setWebsite] = useState('');
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState('idle');
    const [message, setMessage] = useState('');
    const startedRef = useRef(false);

    const markStarted = () => {
        if (startedRef.current) return;
        startedRef.current = true;
        track('company_enquiry_started', { source_page: currentPath() });
    };

    const update = (field) => (event) => {
        markStarted();
        setValues((previous) => ({ ...previous, [field]: event.target.value }));
        if (errors[field]) setErrors((previous) => ({ ...previous, [field]: undefined }));
    };

    const submit = async (event) => {
        event.preventDefault();
        if (status === 'sending') return;
        const validation = validateCompanyEnquiry(values);
        if (!validation.ok) {
            setErrors(validation.errors);
            setStatus('idle');
            setMessage('');
            return;
        }
        setStatus('sending');
        setMessage('');
        try {
            const response = await fetch('/api/company-enquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...validation.data, website, sourcePage: currentPath() }),
            });
            const result = await response.json().catch(() => null);
            if (response.ok && result?.success) {
                // Fired only after the server confirmed the email was sent.
                track('company_enquiry_submitted', { source_page: currentPath() });
                setStatus('sent');
                setValues(EMPTY);
                return;
            }
            setErrors(result?.errors ?? {});
            setMessage(result?.message || 'Your enquiry could not be sent. Please try again.');
            setStatus('error');
        } catch {
            setMessage('The connection was interrupted. Please try again.');
            setStatus('error');
        }
    };

    if (status === 'sent') {
        return (
            <div className="enquiry-card" role="status">
                <h3 className="service-title">Thanks, we&apos;ve got your enquiry.</h3>
                <p className="service-description">
                    We&apos;ll reply by email, usually within one working day.
                </p>
            </div>
        );
    }

    const field = (name, label, props = {}) => (
        <div className="enquiry-field">
            <label htmlFor={`enquiry-${name}`} className="enquiry-label">{label}</label>
            {props.multiline ? (
                <textarea
                    id={`enquiry-${name}`}
                    name={name}
                    rows={5}
                    maxLength={ENQUIRY_LIMITS[name]}
                    value={values[name]}
                    onChange={update(name)}
                    onFocus={markStarted}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `enquiry-${name}-error` : undefined}
                    className="enquiry-input"
                    placeholder={props.placeholder}
                />
            ) : (
                <input
                    id={`enquiry-${name}`}
                    name={name}
                    type={props.type ?? 'text'}
                    autoComplete={props.autoComplete}
                    maxLength={ENQUIRY_LIMITS[name]}
                    value={values[name]}
                    onChange={update(name)}
                    onFocus={markStarted}
                    aria-invalid={Boolean(errors[name])}
                    aria-describedby={errors[name] ? `enquiry-${name}-error` : undefined}
                    className="enquiry-input"
                />
            )}
            {errors[name] ? (
                <p id={`enquiry-${name}-error`} className="enquiry-error">{errors[name]}</p>
            ) : null}
        </div>
    );

    return (
        <form onSubmit={submit} noValidate className="enquiry-card" data-ph-mask>
            <div className="enquiry-grid">
                {field('name', 'Name', { autoComplete: 'name' })}
                {field('email', 'Work email', { type: 'email', autoComplete: 'email' })}
            </div>
            {field('company', 'Company', { autoComplete: 'organization' })}
            {field('message', 'Who are you hiring?', {
                multiline: true,
                placeholder: 'Role, seniority, location and timeline',
            })}
            {/* Honeypot: hidden from people, filled by bots. */}
            <div aria-hidden="true" className="enquiry-honeypot">
                <label htmlFor="enquiry-website">Website</label>
                <input
                    id="enquiry-website"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(event) => setWebsite(event.target.value)}
                />
            </div>
            {message ? <p role="alert" className="enquiry-error">{message}</p> : null}
            <button type="submit" className="cta-button enquiry-submit" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send enquiry'}
            </button>
        </form>
    );
}
