"use client";

import Link from "next/link";
import { useState, useEffect, type FormEvent, type ChangeEvent } from "react";
import styles from "./contact.module.css";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialFormData: FormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {};
  if (!data.name.trim()) errors.name = "Name is required";
  if (!data.email.trim()) {
    errors.email = "Email is required";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = "Please enter a valid email address";
  }
  if (!data.subject.trim()) errors.subject = "Subject is required";
  if (!data.message.trim()) errors.message = "Message is required";
  return errors;
}

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    try {
      performance.mark("page-contact-start");
      performance.measure("page-contact-load", "layout-render-start", "page-contact-start");
    } catch (err) {
      console.error("Failed to measure contact page load", err);
    }
  }, []);

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      setSubmitted(true);
    }
  }

  if (submitted) {
    return (
      <main id="main-content" className={styles.container}>
        <div className={styles.confirmation}>
          <h2 className={styles.confirmationHeading}>Message Sent!</h2>
          <p className={styles.confirmationText}>
            Thank you for reaching out, <strong>{formData.name}</strong>. We will get back to you at{" "}
            <strong>{formData.email}</strong> as soon as possible.
          </p>
        </div>
        <Link href="/contact" className={styles.backLink}>
          &larr; Send another message
        </Link>
      </main>
    );
  }

  return (
    <main id="main-content" className={styles.container}>
      <h1 className={styles.heading}>Contact Us</h1>
      <p className={styles.description}>
        Have a question or feedback? Fill out the form below and we will get back to you.
      </p>

      <form className={styles.form} onSubmit={handleSubmit} noValidate>
        <div className={styles.field}>
          <label htmlFor="name" className={`${styles.label} ${styles.required}`}>
            Name
          </label>
          <input
            id="name"
            name="name"
            type="text"
            className={`${styles.input} ${errors.name ? styles.inputError : ""}`}
            value={formData.name}
            onChange={handleChange}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && (
            <p id="name-error" className={styles.error} role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="email" className={`${styles.label} ${styles.required}`}>
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            className={`${styles.input} ${errors.email ? styles.inputError : ""}`}
            value={formData.email}
            onChange={handleChange}
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />
          {errors.email && (
            <p id="email-error" className={styles.error} role="alert">
              {errors.email}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="subject" className={`${styles.label} ${styles.required}`}>
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            className={`${styles.input} ${errors.subject ? styles.inputError : ""}`}
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={!!errors.subject}
            aria-describedby={errors.subject ? "subject-error" : undefined}
          />
          {errors.subject && (
            <p id="subject-error" className={styles.error} role="alert">
              {errors.subject}
            </p>
          )}
        </div>

        <div className={styles.field}>
          <label htmlFor="message" className={`${styles.label} ${styles.required}`}>
            Message
          </label>
          <textarea
            id="message"
            name="message"
            className={`${styles.textarea} ${errors.message ? styles.inputError : ""}`}
            value={formData.message}
            onChange={handleChange}
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
          />
          {errors.message && (
            <p id="message-error" className={styles.error} role="alert">
              {errors.message}
            </p>
          )}
        </div>

        <button type="submit" className={styles.submitButton}>
          Send Message
        </button>
      </form>
    </main>
  );
}
