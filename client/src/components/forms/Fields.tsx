import { useRef, type ReactNode } from 'react';
import { SERVICE_OPTIONS, type ApiSuccess } from '@blueroute/shared';
import { gsap, ScrollTrigger, useGSAP } from '../../lib/motion';
import { COMPANY } from '../../data/content';
import { Arrow } from '../Icon';

interface FieldProps {
  label: string;
  name: string;
  required?: boolean;
  full?: boolean;
  error?: string;
  children: ReactNode;
}

export function Field({ label, name, required, full, error, children }: FieldProps) {
  return (
    <div className={['field', full && 'full', error && 'is-error'].filter(Boolean).join(' ')}>
      <label htmlFor={`f-${name}`}>{label}{required && <> <span className="req">*</span></>}</label>
      {children}
      {error && <span className="err">{error}</span>}
    </div>
  );
}

export function ServiceChecks({ label, selected, onToggle }: { label: string; selected: string[]; onToggle: (s: string) => void }) {
  return (
    <div className="field full">
      <label>{label}</label>
      <div className="checks">
        {SERVICE_OPTIONS.map((s) => (
          <label key={s} className="check">
            <input type="checkbox" checked={selected.includes(s)} onChange={() => onToggle(s)} />
            <span>{s}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

export function SubmitRow({ note, sending, error, children }: { note: string; sending: boolean; error?: string; children: ReactNode }) {
  return (
    <div className="full form__foot">
      <span className="form__note" role={error ? 'alert' : undefined} style={error ? { color: '#e0433a' } : undefined}>{error ?? note}</span>
      <button className="btn btn--solid" type="submit" disabled={sending}>{sending ? 'Sending…' : children}<Arrow /></button>
    </div>
  );
}

/** Confirmation card: the MongoDB reference number, or (static hosting) a prompt to send the drafted email. */
export function FormSuccess({ result }: { result: ApiSuccess | null }) {
  const ref = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.from(ref.current, { y: 30, autoAlpha: 0, duration: 0.8, ease: 'expo.out', onComplete: () => ScrollTrigger.refresh() });
  });
  if (!result) {
    return (
      <div className="form-success is-on" ref={ref} role="status">
        <div className="label">Almost done</div>
        <h3 className="h-md">Your email app has opened with your details.</h3>
        <p style={{ color: 'rgba(255,255,255,.7)' }}>Press send and our team will reply within one business day. Nothing opened? Email <a href={`mailto:${COMPANY.email}`} style={{ color: '#fff' }}>{COMPANY.email}</a> or call {COMPANY.phones[0].label}.</p>
      </div>
    );
  }
  return (
    <div className="form-success is-on" ref={ref} role="status">
      <div className="label">Request received · Ref {result.reference}</div>
      <h3 className="h-md">Thank you — we’ll be in touch.</h3>
      <p style={{ color: 'rgba(255,255,255,.7)' }}>Our team typically responds within one business day. Quote reference <b>{result.reference}</b> when you call {COMPANY.phones[0].label}.</p>
    </div>
  );
}
