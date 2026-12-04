import { useState, type ChangeEvent, type FormEvent } from 'react';
import { fieldErrors, type ApiSuccess, type z } from '@blueroute/shared';
import { openMailto, postJson, STATIC_FORMS } from '../../lib/api';
import { scrollTo } from '../../lib/motion';

type Values = Record<string, string | string[]>;
/** `result` is the saved record, or null when the form was handed to the visitor's email app. */
type Status = { state: 'idle' | 'sending' } | { state: 'done'; result: ApiSuccess | null } | { state: 'error'; message: string };

/**
 * Controlled form state validated with the same Zod schema the API uses.
 * With an API it returns the server's reference number; on a static build
 * (GitHub Pages) it opens a pre-filled email to `mail.to` instead.
 */
export function useForm<V extends Values>(schema: z.ZodType, endpoint: string, initial: V, mail: { to: string; subject: string }) {
  const [values, setValues] = useState<V>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>({ state: 'idle' });

  const set = (name: keyof V & string, value: string | string[]): void => {
    setValues((v) => ({ ...v, [name]: value }));
    setErrors((e) => {
      if (!e[name]) return e;
      const { [name]: _removed, ...rest } = e;
      return rest;
    });
  };

  const bind = (name: keyof V & string) => ({
    id: `f-${name}`,
    name,
    value: values[name] as string,
    onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => set(name, e.target.value),
  });

  const toggle = (name: keyof V & string, option: string): void => {
    const list = (values[name] as string[]) ?? [];
    set(name, list.includes(option) ? list.filter((o) => o !== option) : [...list, option]);
  };

  const focusFirstError = (errs: Record<string, string>): void => {
    const first = Object.keys(errs)[0];
    const el = first ? document.getElementById(`f-${first}`)?.closest<HTMLElement>('.field') : null;
    if (el) scrollTo(el, -140);
  };

  /** `extra` holds values kept outside the form fields (e.g. Import/Export). */
  const onSubmit = async (e: FormEvent, extra: Record<string, unknown> = {}): Promise<void> => {
    e.preventDefault();
    const parsed = schema.safeParse({ ...values, ...extra });
    if (!parsed.success) {
      const errs = fieldErrors(parsed.error);
      setErrors(errs);
      focusFirstError(errs);
      return;
    }
    if (STATIC_FORMS) {
      openMailto(mail.to, mail.subject, parsed.data as Record<string, unknown>);
      setStatus({ state: 'done', result: null });
      return;
    }
    setStatus({ state: 'sending' });
    const res = await postJson(endpoint, parsed.data);
    if (res.ok) {
      setStatus({ state: 'done', result: res });
      return;
    }
    if (res.fields) {
      setErrors(res.fields);
      focusFirstError(res.fields);
    }
    setStatus({ state: 'error', message: res.error });
  };

  return { values, errors, status, set, bind, toggle, onSubmit };
}
