import { test } from 'node:test';
import assert from 'node:assert/strict';
import { enquiryEmailText, validateCompanyEnquiry } from '../../src/lib/company-enquiry.js';

const valid = { name: 'Ada', email: 'ada@example.com', company: 'Example Labs', message: 'Two Rust engineers' };

test('a complete enquiry validates and is trimmed', () => {
    const result = validateCompanyEnquiry({ ...valid, name: '  Ada  ' });
    assert.equal(result.ok, true);
    assert.equal(result.data.name, 'Ada');
});

test('missing or invalid fields return one message per field', () => {
    const result = validateCompanyEnquiry({ name: '', email: 'nope', company: '', message: '' });
    assert.equal(result.ok, false);
    assert.deepEqual(Object.keys(result.errors).sort(), ['company', 'email', 'message', 'name']);
});

test('over-long messages are rejected', () => {
    assert.equal(validateCompanyEnquiry({ ...valid, message: 'x'.repeat(3001) }).ok, false);
});

test('email body includes the details and page', () => {
    const text = enquiryEmailText(valid, { sourcePage: '/for-employers' });
    assert.match(text, /Company: Example Labs/);
    assert.match(text, /Page: \/for-employers/);
});
