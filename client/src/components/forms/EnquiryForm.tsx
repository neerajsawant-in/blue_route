import { INCOTERMS, TRANSPORT_MODES, enquirySchema } from '@blueroute/shared';
import { COMPANY } from '../../data/content';
import { useForm } from './useForm';
import { Field, FormSuccess, ServiceChecks, SubmitRow } from './Fields';

export type TradeType = 'Import' | 'Export';

export function EnquiryForm({ type }: { type: TradeType }) {
  const { values, errors, status, bind, toggle, onSubmit } = useForm(enquirySchema, '/enquiries', {
    services: [] as string[], name: '', company: '', phone: '', email: '', origin: '', destination: '', mode: '', cargo: '', weight: '', dimensions: '', readyDate: '', incoterms: '', message: '',
  }, { to: COMPANY.email, subject: `${type} enquiry — website` });

  if (status.state === 'done') return <FormSuccess result={status.result} />;

  return (
    <form className="form" noValidate onSubmit={(e) => void onSubmit(e, { type })}>
      <ServiceChecks label="Services required" selected={values.services} onToggle={(s) => toggle('services', s)} />
      <Field label="Name" name="name" required error={errors.name}><input type="text" autoComplete="name" {...bind('name')} /></Field>
      <Field label="Company" name="company" error={errors.company}><input type="text" autoComplete="organization" {...bind('company')} /></Field>
      <Field label="Phone" name="phone" required error={errors.phone}><input type="tel" autoComplete="tel" {...bind('phone')} /></Field>
      <Field label="Email address" name="email" required error={errors.email}><input type="email" autoComplete="email" {...bind('email')} /></Field>
      <Field label="Origin (city / port)" name="origin" required error={errors.origin}><input type="text" placeholder="e.g. Shanghai, CN" {...bind('origin')} /></Field>
      <Field label="Destination (city / port)" name="destination" required error={errors.destination}><input type="text" placeholder="e.g. Nhava Sheva, IN" {...bind('destination')} /></Field>
      <Field label="Preferred mode" name="mode" error={errors.mode}>
        <select {...bind('mode')}><option value="">Select…</option>{TRANSPORT_MODES.map((m) => <option key={m}>{m}</option>)}</select>
      </Field>
      <Field label="Commodity / cargo type" name="cargo" error={errors.cargo}><input type="text" placeholder="e.g. machinery parts" {...bind('cargo')} /></Field>
      <Field label="Weight (kg)" name="weight" error={errors.weight}><input type="number" min={0} {...bind('weight')} /></Field>
      <Field label="Dimensions / volume" name="dimensions" error={errors.dimensions}><input type="text" placeholder="L × W × H or CBM" {...bind('dimensions')} /></Field>
      <Field label="Cargo ready date" name="readyDate" error={errors.readyDate}><input type="date" {...bind('readyDate')} /></Field>
      <Field label="Incoterms" name="incoterms" error={errors.incoterms}>
        <select {...bind('incoterms')}><option value="">Select…</option>{INCOTERMS.map((m) => <option key={m}>{m}</option>)}</select>
      </Field>
      <Field label="Message" name="message" required full error={errors.message}><textarea {...bind('message')} /></Field>
      <SubmitRow note="Quotes usually within one business day." sending={status.state === 'sending'} error={status.state === 'error' ? status.message : undefined}>Request a quote</SubmitRow>
    </form>
  );
}
