import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import CountryPhoneInput from "./CountryPhoneInput";
import { internationalPhone } from "../data/phoneCountries";

export default function CourseEnquiryModal({ courseName, onClose }: { courseName: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pending = useRef(false);
  const [sending, setSending] = useState(false);
  const [countryCode, setCountryCode] = useState("IN");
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

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (pending.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (key: string) => String(data.get(key) ?? "").trim();
    const phone = internationalPhone(countryCode, value("phone"));
    if (!/^\+[1-9][0-9]{6,14}$/.test(phone)) {
      setStatus({ success: false, message: "Please enter a valid phone number for the selected country (7–15 digits including the country code)." });
      return;
    }
    pending.current = true;
    setSending(true);
    setStatus(null);
    try {
      const response = await fetch(`${import.meta.env.BASE_URL}api/course.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: value("name"), email: value("email"), phone, course: courseName, message: value("message") }),
      });
      if (!(response.headers.get("content-type") ?? "").includes("application/json")) {
        throw new Error("Enquiry service is unavailable. Please try again later.");
      }
      const result = await response.json() as { success?: boolean; message?: string };
      if (!response.ok || !result.success) throw new Error(result.message || "Unable to send your enquiry. Please try again.");
      setStatus({ success: true, message: "Thank you! Your course enquiry has been sent. Our team will contact you shortly." });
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
        <form onSubmit={submit} aria-busy={sending} className="flex flex-col gap-4">
          <fieldset disabled={sending || status?.success} className="flex flex-col gap-4 border-0 p-0">
            <label className="flex flex-col gap-1.5">Name<input name="name" autoComplete="name" placeholder="Enter your full name" required maxLength={150} className={inputClass} /></label>
            <label className="flex flex-col gap-1.5">Email<input name="email" type="email" autoComplete="email" placeholder="Enter your email address" required maxLength={255} className={inputClass} /></label>

            <CountryPhoneInput countryCode={countryCode} onCountryChange={setCountryCode} />

            <label className="flex flex-col gap-1.5">Message<textarea name="message" placeholder="What would you like to know about this course?" rows={4} required minLength={10} maxLength={255} className={`${inputClass} resize-y`} /></label>

            <button type="submit" className=" inline-flex px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] text-white cursor-pointer justify-center font-instrument font-medium text-[18px] hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] max-lg:py-2 max-sm:text-[16px] max-sm:px-[20px]">{sending ? "Sending…" : "Send Enquiry"}</button>
          </fieldset>
          {status && <p role={status.success ? "status" : "alert"} className={status.success ? "text-green-700" : "text-red-700"}>{status.message}</p>}
        </form>
      </div>
    </dialog>
  );
}
