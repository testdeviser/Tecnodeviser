import { useState, useEffect, type ChangeEvent, type FormEvent } from "react";
import { readyBg, readyLeftImg } from "../../assets/images";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

type ContactFormErrors = Partial<Record<keyof ContactFormData, string>>;

const initialFormData: ContactFormData = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

const ContactForm = () => {
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [submitSucceeded, setSubmitSucceeded] = useState(false);

  // Auto-hide the status message after 5 seconds
  useEffect(() => {
    if (!statusMessage) return;
    const timer = setTimeout(() => {
      setStatusMessage("");
      setSubmitSucceeded(false);
    }, 5000);
    return () => clearTimeout(timer);
  }, [statusMessage]);

  const validateForm = (): ContactFormErrors => {
    const e: ContactFormErrors = {};
    const nameRx = /^[a-zA-Z\s.'-]+$/;
    const emailRx = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRx = /^[0-9+\-\s()]{7,15}$/;
    if (!formData.name.trim()) e.name = "Name is required.";
    else if (formData.name.trim().length < 2) e.name = "Name must contain at least 2 characters.";
    else if (!nameRx.test(formData.name.trim())) e.name = "Please enter a valid name.";
    if (!formData.email.trim()) e.email = "Email is required.";
    else if (!emailRx.test(formData.email.trim())) e.email = "Please enter a valid email address.";
    if (!formData.phone.trim()) e.phone = "Phone number is required.";
    else if (!phoneRx.test(formData.phone.trim())) e.phone = "Please enter a valid phone number.";
    if (!formData.message.trim()) e.message = "Message is required.";
    else if (formData.message.trim().length < 10) e.message = "Message must contain at least 10 characters.";
    return e;
  };

  const handleChange = (ev: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const field = ev.target.name as keyof ContactFormData;
    setFormData((p) => ({ ...p, [field]: ev.target.value }));
    if (errors[field]) setErrors((p) => ({ ...p, [field]: undefined }));
    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  const handleSubmit = async (ev: FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    const ve = validateForm();
    if (Object.keys(ve).length > 0) { setErrors(ve); return; }
    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = (await res.json().catch(() => null)) as { message?: string } | null;
      if (!res.ok) throw new Error(result?.message || "Unable to submit the form.");
      setSubmitSucceeded(true);
      setStatusMessage(result?.message || "Your message has been submitted successfully.");
      setFormData(initialFormData);
    } catch (err) {
      setSubmitSucceeded(false);
      setStatusMessage(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputCls = (field: keyof ContactFormData) =>
    `w-full rounded-lg border px-5 py-4 outline-none transition max-lg:py-[8px] ${
      errors[field] ? "border-red-500 focus:border-red-500" : "border-[#ddd] focus:border-[#3578F1]"
    }`;

  return (
    <section
      className="our_ready-section relative bg-cover bg-center bg-no-repeat py-[120px] before:content-[''] before:absolute before:inset-0 before:w-full before:h-full before:bg-[rgba(33,126,185,0.4)] before:backdrop-blur-[12px] max-xl:py-[100px] max-lg:py-[90px] max-md:py-[70px] max-sm:py-[50px]"
      style={{ backgroundImage: `url(${readyBg})` }}
    >
      <div className="max-w-[1720px] mx-auto px-5 relative max-sm:px-[15px]">
        <div className="inner_ready-sec relative flex flex-wrap gap-[52px] max-xl:gap-[30px] max-md:gap-[20px]">

          {/* Left */}
          <div className="lf_ready-div w-[722px] flex flex-col gap-11 max-xl:gap-[30px] max-xl:w-[calc(50%-15px)] max-lg:gap-[20px] max-md:w-full max-sm:gap-[15px]">
            <div className="title_glb-div flex flex-col gap-4">
              <h2 className="glb_sc-hd font-instrument font-bold text-[52px] leading-[62px] capitalize text-white max-xl:text-[44px] max-xl:leading-[54px] max-lg:text-[38px] max-lg:leading-[48px] max-md:text-[32px] max-md:leading-[40px] max-sm:text-[26px] max-sm:leading-[34px]">
                Ready to Build Something For Grow Your Business?
              </h2>
              <p className="font-dm font-normal text-[18px] leading-[29px] text-white max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                Whether you have a clear brief or just an idea we'd love to hear from you. Tell us what you're working on and we'll come back with a plan, a timeline, and a straight answer.
              </p>
            </div>
            <div className="img_lf-rd">
              <img src={readyLeftImg} alt="Ready to build" className="rounded-2xl max-sm:rounded-[10px]" />
            </div>
          </div>

          {/* Right – form */}
          <div className="rt_ready-div w-[calc(100%_-_774px)] p-10 bg-white rounded-2xl flex flex-col gap-6 max-xl:w-[calc(50%-15px)] max-lg:p-[20px] max-lg:gap-[15px] max-md:w-full max-sm:rounded-[10px] max-sm:p-[15px]">
            <div className="hd_frm-div flex items-center gap-2">
              <h3 className="font-instrument font-semibold text-[24px] leading-[29px] text-[#111111] max-lg:text-[22px] max-sm:text-[20px]">
                You are interested in
              </h3>
              <span className="max-lg:hidden"><img src="/src/assets/images/frm_hd-ig.png" alt="" /></span>
            </div>

            <div className="int_box-row flex flex-wrap gap-4">
              <div className="intr_bx-col w-[calc(20%_-_12.8px)] max-lg:w-[calc(25%_-_12px)] border border-[rgba(33,126,185,0.08)] rounded-lg bg-[rgba(33,126,185,0.08)] flex flex-col gap-1 justify-center items-center p-[11px] max-xs:w-[calc(33.33%_-_10.66px)]">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <rect x="4" y="5" width="24" height="22" rx="3" stroke="currentColor" strokeWidth="2" />
                  <path d="M4 11H28M10 8H10.01M14 8H14.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
                <p>Websites</p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              <div className="ready_build-form flex flex-col gap-5 max-sm:gap-[10px]">
                <div className="ready_field-div">
                  <input type="text" name="name" value={formData.name} onChange={handleChange} placeholder="Name" autoComplete="name" className={inputCls("name")} aria-invalid={Boolean(errors.name)} />
                  {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name}</p>}
                </div>
                <div className="ready_field-div">
                  <input type="email" name="email" value={formData.email} onChange={handleChange} placeholder="Email" autoComplete="email" className={inputCls("email")} aria-invalid={Boolean(errors.email)} />
                  {errors.email && <p className="mt-1 text-sm text-red-500">{errors.email}</p>}
                </div>
                <div className="ready_field-div">
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} placeholder="Ph No." autoComplete="tel" className={inputCls("phone")} aria-invalid={Boolean(errors.phone)} />
                  {errors.phone && <p className="mt-1 text-sm text-red-500">{errors.phone}</p>}
                </div>
                <div className="ready_field-div">
                  <textarea name="message" value={formData.message} onChange={handleChange} placeholder="Write a message" className={`${inputCls("message")} h-[120px] resize-none`} aria-invalid={Boolean(errors.message)} />
                  {errors.message && <p className="mt-1 text-sm text-red-500">{errors.message}</p>}
                </div>
                <div className="ready_field-submit">
                  <button type="submit" disabled={isSubmitting} className="w-fit rounded-full bg-gradient-to-r from-[#3578F1] to-[#00BFD0] px-8 py-3 font-medium text-white transition hover:bg-gradient-to-b hover:from-[#047AF9] hover:to-[#00C3D3] disabled:cursor-not-allowed disabled:opacity-60 max-xl:py-[13.5px] max-lg:px-[20px] max-lg:py-[9.5px] max-sm:py-[8px] cursor-pointer">
                    {isSubmitting ? "Submitting..." : "Submit"}
                  </button>
                  {statusMessage && (
                    <p className={`mt-2 text-sm ${submitSucceeded ? "text-green-600" : "text-red-500"}`}>{statusMessage}</p>
                  )}
                </div>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
