import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { validateEnquiry } from "@/lib/enquiry";

export function EnquiryForm({ kind = "contact" }: { kind?: "contact" | "employer" | "candidate" }) {
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [reviewed, setReviewed] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next = validateEnquiry({ name: String(data.get('name') ?? ''), email: String(data.get('email') ?? ''), message: String(data.get('message') ?? '') });
    setErrors(next);
    if (Object.keys(next).length === 0) setReviewed(true);
  }
  return <div className="enquiry-area">
    <div className="form-note"><span className="status-dot" /> DEMO FORM — NOT CONNECTED</div>
    <p className="form-disclaimer">You can preview this form. Your details won’t be sent or stored.</p>
    {reviewed ? <div className="form-result" role="status"><Check size={28} /><h3>Your details are ready.</h3><p>This is a demo. No {kind === 'candidate' ? 'registration' : 'enquiry'} has been sent or saved.</p><Button variant="editorialOutline" onClick={() => setReviewed(false)}>Back to form <ArrowUpRight /></Button></div> : <form noValidate onSubmit={submit}>
      <div className="form-grid">
        <Field label="Name" name="name" error={errors['name']} />
        <Field label={kind === 'candidate' ? 'Email' : 'Work email'} name="email" type="email" error={errors['email']} />
        <Field label={kind === 'candidate' ? 'Current role' : 'Company'} name="company" required={false} />
        <label className="form-field">{kind === 'candidate' ? 'Area of interest' : 'Enquiry type'}<select name="type" defaultValue={kind === 'candidate' ? 'Career opportunities' : kind === 'employer' ? 'Hiring talent' : 'General enquiry'}>{(kind === 'candidate' ? ['Career opportunities', 'Leadership opportunities', 'Career conversation'] : ['General enquiry', 'Hiring talent', 'Executive search', 'Career opportunities']).map(option => <option key={option}>{option}</option>)}</select></label>
      </div>
      <label className="form-field">{kind === 'candidate' ? 'Tell us about your next move' : 'Message'}<textarea name="message" aria-label={kind === 'candidate' ? 'Tell us about your next move' : 'Message'} rows={4} required aria-invalid={!!errors['message']} aria-describedby={errors['message'] ? 'message-error' : undefined} />{errors['message'] && <span id="message-error" className="field-error">{errors['message']}</span>}</label>
      <Button variant="editorial" type="submit">{kind === 'candidate' ? 'Preview registration' : 'Preview enquiry'} <ArrowUpRight /></Button>
    </form>}
  </div>;
}
function Field({ label, name, type = 'text', error, required = true }: { label: string; name: string; type?: string; error: string | undefined; required?: boolean } | { label: string; name: string; type?: string; error?: never; required?: boolean }) {
  return <label className="form-field">{label}{!required && <span className="optional">Optional</span>}<input name={name} aria-label={label} type={type} required={required} autoComplete={name === 'name' ? 'name' : name === 'email' ? 'email' : 'organization'} aria-invalid={!!error} aria-describedby={error ? `${name}-error` : undefined} />{error && <span id={`${name}-error`} className="field-error">{error}</span>}</label>;
}