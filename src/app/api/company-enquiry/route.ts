import { NextResponse } from 'next/server';
import { Resend } from 'resend';
import { enquiryEmailText, validateCompanyEnquiry } from '@/lib/company-enquiry';
import { cleanPath } from '@/lib/analytics-events';
import { rateLimitAllow } from '@/lib/rate-limit';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const ENQUIRY_RATE_LIMIT = { limit: 5, windowMs: 10 * 60 * 1000 };

const jsonError = (code: string, message: string, status: number, errors?: object) => (
    NextResponse.json({ success: false, code, message, ...(errors ? { errors } : {}) }, { status })
);

const requestIp = (req: Request) => {
    const forwarded = req.headers.get('x-forwarded-for');
    const first = forwarded?.split(',')[0]?.trim();
    return first || req.headers.get('x-real-ip') || 'unknown';
};

export async function POST(req: Request) {
    let body: any;
    try {
        body = await req.json();
    } catch {
        return jsonError('INVALID_REQUEST', 'The enquiry could not be read. Please try again.', 400);
    }

    // Honeypot: bots fill hidden fields. Pretend success, send nothing.
    if (typeof body?.website === 'string' && body.website.trim()) {
        return NextResponse.json({ success: true }, { status: 202 });
    }

    if (!rateLimitAllow(`enquiry:${requestIp(req)}`, ENQUIRY_RATE_LIMIT)) {
        return jsonError('RATE_LIMITED', 'Too many enquiries. Please try again later.', 429);
    }

    const validation = validateCompanyEnquiry({
        name: body?.name,
        email: body?.email,
        company: body?.company,
        message: body?.message,
    });
    if (!validation.ok) {
        return jsonError('INVALID_ENQUIRY', 'Please check the form and try again.', 400, validation.errors);
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.ENQUIRY_TO_EMAIL;
    const from = process.env.ENQUIRY_FROM_EMAIL;
    if (!apiKey || !to || !from) {
        console.error('Company enquiry is missing email configuration.');
        return jsonError(
            'SERVICE_UNAVAILABLE',
            'Enquiries are temporarily unavailable. Please contact us on Telegram.',
            503,
        );
    }

    const data = validation.data!;
    try {
        const resend = new Resend(apiKey);
        const { error } = await resend.emails.send({
            from,
            to: to.split(',').map((address) => address.trim()).filter(Boolean),
            replyTo: data.email,
            subject: `Company enquiry: ${data.company}`.slice(0, 200),
            text: enquiryEmailText(data, { sourcePage: cleanPath(body?.sourcePage) }),
        });
        if (error) {
            console.error('Company enquiry email failed:', error.name ?? 'UNKNOWN');
            return jsonError('SEND_FAILED', 'Your enquiry could not be sent. Please try again.', 502);
        }
    } catch (error: any) {
        console.error('Company enquiry email failed:', error?.name ?? 'UNKNOWN');
        return jsonError('SEND_FAILED', 'Your enquiry could not be sent. Please try again.', 502);
    }

    return NextResponse.json({ success: true });
}
