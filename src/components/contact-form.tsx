"use client";

import { useMemo, useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { contact } from "@/content/profile";

type FormState = {
  name: string;
  email: string;
  organisation: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormState, string>>;

const initial: FormState = {
  name: "",
  email: "",
  organisation: "",
  message: "",
};

function validate(values: FormState): FormErrors {
  const errors: FormErrors = {};
  if (!values.name.trim()) errors.name = "Please enter your name.";
  if (!values.email.trim()) {
    errors.email = "Please enter your email.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!values.message.trim()) {
    errors.message = "Please include a short message.";
  } else if (values.message.trim().length < 20) {
    errors.message = "Add a little more detail (at least 20 characters).";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initial);
  const [touched, setTouched] = useState<Partial<Record<keyof FormState, boolean>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validate(values), [values]);
  const show = (key: keyof FormState) =>
    Boolean((touched[key] || submitted) && errors[key]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
    const nextErrors = validate(values);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      values.organisation.trim()
        ? `Organisation: ${values.organisation.trim()}`
        : null,
      "",
      values.message.trim(),
    ]
      .filter(Boolean)
      .join("\n");

    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
      contact.mailtoSubject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    toast.success("Opening your email client…");
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <FieldGroup>
        <div className="grid gap-5 sm:grid-cols-2">
          <Field data-invalid={show("name") ? true : undefined}>
            <FieldLabel htmlFor="name">Name</FieldLabel>
            <Input
              id="name"
              name="name"
              autoComplete="name"
              value={values.name}
              aria-invalid={show("name") || undefined}
              onBlur={() => setTouched((t) => ({ ...t, name: true }))}
              onChange={(e) => update("name", e.target.value)}
              placeholder="Your name"
            />
            {show("name") ? <FieldError>{errors.name}</FieldError> : null}
          </Field>

          <Field data-invalid={show("email") ? true : undefined}>
            <FieldLabel htmlFor="email">Email</FieldLabel>
            <Input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={values.email}
              aria-invalid={show("email") || undefined}
              onBlur={() => setTouched((t) => ({ ...t, email: true }))}
              onChange={(e) => update("email", e.target.value)}
              placeholder="you@company.com"
            />
            {show("email") ? <FieldError>{errors.email}</FieldError> : null}
          </Field>

          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="organisation">Organisation (optional)</FieldLabel>
            <Input
              id="organisation"
              name="organisation"
              autoComplete="organization"
              value={values.organisation}
              onChange={(e) => update("organisation", e.target.value)}
              placeholder="Company or lab"
            />
          </Field>

          <Field
            data-invalid={show("message") ? true : undefined}
            className="sm:col-span-2"
          >
            <FieldLabel htmlFor="message">Message</FieldLabel>
            <Textarea
              id="message"
              name="message"
              rows={5}
              value={values.message}
              aria-invalid={show("message") || undefined}
              onBlur={() => setTouched((t) => ({ ...t, message: true }))}
              onChange={(e) => update("message", e.target.value)}
              placeholder="What are you building, and how can I help?"
            />
            {show("message") ? (
              <FieldError>{errors.message}</FieldError>
            ) : (
              <FieldDescription>
                Submitting opens a mailto draft to {contact.email}.
              </FieldDescription>
            )}
          </Field>
        </div>
      </FieldGroup>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit" size="lg">
          Send via email
        </Button>
        <a
          href={`mailto:${contact.email}?subject=${encodeURIComponent(
            contact.mailtoSubject
          )}`}
          className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Or email directly
        </a>
      </div>
    </form>
  );
}
