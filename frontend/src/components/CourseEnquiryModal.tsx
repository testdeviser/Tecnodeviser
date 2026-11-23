import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import CountryPhoneInput from "./CountryPhoneInput";
import { internationalPhone } from "../data/phoneCountries";

const NAME_MAX = 100;
const normalizeWhitespace = (value: string) => value.replace(/\s+/g, " ").trim();

/**
 * final = false -> typing ke time (min-length ka error nahi dikhayega)
 * final = true  -> blur / submit ke time (full validation)
 */
const validateName = (raw: string, final = false): string | undefined => {
  const name = raw.trim();

  if (!name) return final ? "Please enter your name." : undefined;

  if (raw !== raw.trimStart()) return "Name cannot start with a space.";

  if (/\d/.test(name)) return "Name cannot contain numbers.";

  if (/[^\p{L}\p{M} '’.-]/u.test(name)) {
    return "Only letters, spaces, hyphen (-), apostrophe (') and dot (.) are allowed.";
  }


  if (/[’.-]{2,}/.test(name)) {
    return "Please don't use consecutive special characters.";
  }

  if (name.length > NAME_MAX) {
    return `Name cannot be longer than ${NAME_MAX} characters.`;
  }

  if (final) {
    if (/^[ '’.-]|[ '’.-]$/.test(name)) {
      return "Name must start and end with a letter.";
    }
    if (name.replace(/[^\p{L}\p{M}]/gu, "").length < 2) {
      return "Name must contain at least 2 letters.";
    }
  }

  return undefined;
};

export default function CourseEnquiryModal({ courseName, onClose }: { courseName: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [countryCode, setCountryCode] = useState("IN");
  const [formValues, setFormValues] = useState({ name: "", email: "", phone: "", message: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof typeof formValues, string>>>({});
  const [status, setStatus] = useState<{ success: boolean; message: string } | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousFocus = document.activeElement;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog?.showModal();
    return () => {
      dialog?.close();
      document.body.style.overflow = overflow;
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, []);

  const validateField = (field: keyof typeof formValues, value: string): string | undefined => {

    if (field === "name") {
      return validateName(value, true);
    }

    if (field === "email") {
      if (!value.trim()) return "Email is required.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) return "Please enter a valid email address.";
    }
    if (field === "phone") {
      const digits = value.replace(/[^0-9]/g, "");
      if (!digits) return "Phone number is required.";
    }
    if (field === "message") {
      const message = normalizeWhitespace(value);
      if (!message) return "Message is required.";
      if (message.length < 10) return "Message must contain at least 10 characters.";
    }
    return undefined;
  };

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = event.target.name as keyof typeof formValues;
    const raw = event.target.value;
    const hasInvalidPhoneCharacters = field === "phone" && /[^0-9]/.test(raw);

    let value = raw;
    let error: string | undefined;

    if (field === "phone") {
      value = raw.replace(/[^0-9]/g, "");
      error = hasInvalidPhoneCharacters
        ? "Please enter numbers only."
        : validateField(field, value);
    } else if (field === "name") {
      if (raw !== raw.trimStart()) {
        // Pehla space type nahi hone dena
        value = raw.trimStart();
        error = "Name cannot start with a space.";
      } else {
        error = validateName(raw, false);
      }
    } else {
      error = validateField(field, value);
    }

    setFormValues((previous) => ({ ...previous, [field]: value }));
    setErrors((previous) => ({ ...previous, [field]: error }));
    setStatus(null);
  };

  const handleNameBlur = () => {
    const cleaned = formValues.name.trim();
    setFormValues((previous) => ({ ...previous, name: cleaned }));
    setErrors((previous) => ({ ...previous, name: validateName(cleaned, true) }));
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;

    const nextErrors: Partial<Record<keyof typeof formValues, string>> = {};
    (Object.keys(formValues) as Array<keyof typeof formValues>).forEach((field) => {
      const error = validateField(field, formValues[field]);
      if (error) nextErrors[field] = error;
    });

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    const form = event.currentTarget;
    const phone = internationalPhone(countryCode, formValues.phone);
    pending.current = true;
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/course.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: normalizeWhitespace(formValues.name), email: formValues.email.trim(), phone, course: courseName, message: normalizeWhitespace(formValues.message) }),
      });
      if (!(response.headers.get("content-type") ?? "").includes("application/json")) {
        throw new Error("Enquiry service is unavailable. Please try again later.");
      }
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to send your enquiry. Please try again.");
      setStatus({ success: true, message: "Thank you! Your course enquiry has been sent. Our team will contact you shortly." });
      setFormValues({ name: "", email: "", phone: "", message: "" });
      setErrors({});
      form.reset();
    } catch (error) {
      setStatus({ success: false, message: error instanceof Error ? error.message : "Unable to send your enquiry. Please try again." });
    } finally {
      pending.current = false;
      setSending(false);
    }
  };
  const inputClass = "w-full rounded-lg border border-[#BFD9EB] bg-white px-4 py-3 text-[#111] outline-none focus:border-[#217EB9] focus:ring-1 focus:ring-[#217EB9]";

  return (
    <dialog ref={dialogRef} aria-labelledby="course-enquiry-title" aria-describedby="course-enquiry-description"
      onCancel={(event) => { event.preventDefault(); if (!pending.current) onClose(); }}
      onClick={(event) => { if (event.target === event.currentTarget && !pending.current) onClose(); }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-32px)] max-w-[520px] overflow-y-auto rounded-2xl border-0 bg-white p-0 text-[#111] shadow-2xl backdrop:bg-black/60 font-['DM_Sans']">
      <div className="relative p-7 max-sm:p-5">
        <button type="button" onClick={onClose} disabled={sending} aria-label="Close enquiry form" className="absolute right-4 top-3 cursor-pointer rounded-full px-3 py-1 text-2xl text-[#217EB9] disabled:opacity-50 text-[25px] leading-[25px] w-[35px] h-[35px] flex justify-center items-center bg-[#217EB9]/11 text-[#217EB9]">×</button>
        <h2 id="course-enquiry-title" className="pr-9 font-['Instrument_Sans'] text-3xl font-semibold">Enquire About This Course</h2>
        <p id="course-enquiry-description" className="mb-5 mt-3 text-[#217EB9]">{courseName}</p>
        <form onSubmit={submit} noValidate aria-busy={sending} className="flex flex-col gap-4">
          <fieldset disabled={sending || status?.success} className="flex flex-col gap-4 border-0 p-0">
            <label className="flex flex-col gap-1.5">Name<input name="name" value={formValues.name} onChange={handleChange} onBlur={handleNameBlur} aria-invalid={!!errors.name} autoComplete="name" placeholder="Enter your full name" maxLength={NAME_MAX} className={`${inputClass} ${errors.name ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`} />{errors.name && <span className="text-sm text-red-600">{errors.name}</span>}</label>
            <label className="flex flex-col gap-1.5">Email<input name="email" type="email" value={formValues.email} onChange={handleChange} aria-invalid={!!errors.email} autoComplete="email" placeholder="Enter your email address" maxLength={255} className={`${inputClass} ${errors.email ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`} />{errors.email && <span className="text-sm text-red-600">{errors.email}</span>}</label>

            <div className="flex flex-col"><CountryPhoneInput countryCode={countryCode} onCountryChange={(code) => { setCountryCode(code); if (formValues.phone) setErrors((previous) => ({ ...previous, phone: validateField("phone", formValues.phone) })); }} phoneValue={formValues.phone} onPhoneChange={handleChange} invalid={!!errors.phone} />{errors.phone && <span className="mt-1 text-sm text-red-600">{errors.phone}</span>}</div>

            <label className="flex flex-col gap-1.5">Message<textarea name="message" value={formValues.message} onChange={handleChange} aria-invalid={!!errors.message} placeholder="What would you like to know about this course?" rows={4} maxLength={255} className={`${inputClass} resize-y ${errors.message ? "border-red-500 focus:border-red-500 focus:ring-red-500" : ""}`} />{errors.message && <span className="text-sm text-red-600">{errors.message}</span>}</label>

            <button type="submit" className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white cursor-pointer justify-center font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px]">{sending ? "Sending…" : "Send Enquiry"}</button>
          </fieldset>
          {status && <p role={status.success ? "status" : "alert"} className={status.success ? "text-green-700" : "text-red-700"}>{status.message}</p>}
        </form>
      </div>
    </dialog>
  );
}
