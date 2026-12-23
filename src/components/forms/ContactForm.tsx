"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { sendContactMessage } from "@/app/actions/contact";

function Submit() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className="btn btn--solid" disabled={pending}>
      {pending ? "Sending…" : "Send message"}
    </button>
  );
}

function Input({
  name,
  label,
  hint,
  errors,
  value,
  textarea,
  ...rest
}: {
  name: string;
  label: string;
  hint?: string;
  errors?: string[];
  value?: string;
  textarea?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  const id = `contact-${name}`;
  const errorId = errors?.length ? `${id}-error` : undefined;
  return (
    <div className={`field${errors?.length ? " field--error" : ""}`}>
      <label className="field__label" htmlFor={id}>
        {label} {hint && <em>{hint}</em>}
      </label>
      {textarea ? (
        <textarea id={id} name={name} rows={5} defaultValue={value} aria-invalid={!!errorId} aria-describedby={errorId} required maxLength={5000} />
      ) : (
        <input type="text" id={id} name={name} defaultValue={value} aria-invalid={!!errorId} aria-describedby={errorId} {...rest} />
      )}
      {errorId && (
        <p className="field__error" id={errorId}>
          {errors![0]}
        </p>
      )}
    </div>
  );
}

export default function ContactForm() {
  const [state, action] = useActionState(sendContactMessage, undefined);
  if (state?.message && !state.errors) {
    return (
      <div className="notice notice--ok" role="status">
        {state.message}
      </div>
    );
  }
  const v = state?.values;
  const e = state?.errors;
  return (
    <form className="contact-form" action={action} noValidate>
      {state?.message && (
        <div className="notice notice--error" role="alert">
          {state.message}
        </div>
      )}
      <div aria-hidden="true" className="hp">
        <label>
          Leave this field empty
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <div className="contact-form__row">
        <Input name="name" label="Your name" autoComplete="name" required maxLength={100} errors={e?.name} value={v?.name} />
        <Input name="phone" label="Phone number" type="tel" autoComplete="tel" required maxLength={20} errors={e?.phone} value={v?.phone} />
      </div>
      <Input name="email" label="Email" hint="optional" type="email" autoComplete="email" maxLength={200} errors={e?.email} value={v?.email} />
      <Input
        name="body"
        label="What do you need?"
        textarea
        errors={e?.body}
        value={v?.body}
      />
      <Submit />
    </form>
  );
}
