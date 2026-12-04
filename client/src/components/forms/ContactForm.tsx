import { contactSchema } from '@blueroute/shared';
import { COMPANY, COUNTRIES } from '../../data/content';
import { useForm } from './useForm';
import { Field, FormSuccess, ServiceChecks, SubmitRow } from './Fields';

export function ContactForm() {
  const { values, errors, status, bind, toggle, onSubmit } = useForm(contactSchema, '/contact', {
    services: [] as string[], name: '', phone: '', email: '', street: '', apartment: '', city: '', state: '', zip: '', country: 'India', website: '', message: '',
  }, { to: COMPANY.enquiryEmail, subject: 'Appointment request — website' });

  if (status.state === 'done') return <FormSuccess result={status.result} />;

  return (
    <form className="form" noValidate onSubmit={(e) => void onSubmit(e)}>
      <ServiceChecks label="Services you’re interested in" selected={values.services} onToggle={(s) => toggle('services', s)} />
      <Field label="Name" name="name" required error={errors.name}><input type="text" autoComplete="name" {...bind('name')} /></Field>
      <Field label="Phone" name="phone" required error={errors.phone}><input type="tel" autoComplete="tel" {...bind('phone')} /></Field>
      <Field label="Email address" name="email" required full error={errors.email}><input type="email" autoComplete="email" {...bind('email')} /></Field>
      <Field label="Street address" name="street" error={errors.street}><input type="text" autoComplete="address-line1" {...bind('street')} /></Field>
      <Field label="Apartment, suite, etc" name="apartment" error={errors.apartment}><input type="text" autoComplete="address-line2" {...bind('apartment')} /></Field>
      <Field label="City" name="city" required error={errors.city}><input type="text" autoComplete="address-level2" {...bind('city')} /></Field>
      <Field label="State / Province" name="state" required error={errors.state}><input type="text" autoComplete="address-level1" {...bind('state')} /></Field>
      <Field label="ZIP / Postal code" name="zip" required error={errors.zip}><input type="text" autoComplete="postal-code" {...bind('zip')} /></Field>
      <Field label="Country" name="country" required error={errors.country}><input type="text" list="countries" autoComplete="country-name" {...bind('country')} /></Field>
      <Field label="Website" name="website" error={errors.website}><input type="url" {...bind('website')} /></Field>
      <Field label="Message" name="message" required full error={errors.message}><textarea {...bind('message')} /></Field>
      <SubmitRow note="We respond within one business day." sending={status.state === 'sending'} error={status.state === 'error' ? status.message : undefined}>Send request</SubmitRow>
      <datalist id="countries">{COUNTRIES.map((c) => <option key={c} value={c} />)}</datalist>
    </form>
  );
}
