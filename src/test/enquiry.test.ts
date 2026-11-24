import { describe, expect, it } from "vitest";
import { validateEnquiry } from "@/lib/enquiry";
describe('enquiry validation', () => {
  it('requires a name', () => { expect(validateEnquiry({ name:' ', email:'person@example.com', message:'Hiring a director' })['name']).toBeDefined(); });
  it('requires a valid email', () => { expect(validateEnquiry({ name:'Alex', email:'invalid', message:'Hiring a director' })['email']).toBeDefined(); });
  it('requires a message', () => { expect(validateEnquiry({ name:'Alex', email:'person@example.com', message:' ' })['message']).toBeDefined(); });
  it('accepts a completed enquiry', () => { expect(validateEnquiry({ name:'Alex', email:'person@example.com', message:'Hiring a director' })).toEqual({}); });
});