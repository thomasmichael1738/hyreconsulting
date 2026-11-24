export function validateEnquiry(values: { name: string; email: string; message: string }) {
  const errors: Record<string, string> = {};
  if (!values.name.trim()) errors['name'] = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) errors['email'] = "Please enter a valid email address.";
  if (!values.message.trim()) errors['message'] = "Please tell us a little more.";
  return errors;
}