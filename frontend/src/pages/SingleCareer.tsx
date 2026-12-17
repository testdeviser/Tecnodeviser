import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FocusEvent, FormEvent } from "react";
import { useParams, Link } from "react-router-dom";
import Header from "../components/Header/Header";
import Footer from "../components/Footer/Footer";
import { caseBanner } from "../assets/images/caseStudies.images";
import { useCareerOpenings } from "../hooks/useCareerOpenings";
import CareerLoader from "../components/CareerLoader";

// ACF content may already include the heading supplied by the React template.
// Remove only a matching standalone heading at the start, preserving the body.
function jobSectionContent(html: string, heading: string, omitTrailingNote = false): string {
  const normalize = (text: string) => text
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;|&#160;|&#x0*a0;/gi, " ")
    .replace(/\s*\(optional\)/gi, "")
    .replace(/[\s:]+$/g, "")
    .trim()
    .toLowerCase();

  const first = html.match(/^\s*<(p|h[1-6]|strong|b)\b[^>]*>([\s\S]*?)<\/\1>\s*(?:<br\s*\/?>\s*)*/i);
  const content = first && normalize(first[2]) === normalize(heading)
    ? html.slice(first[0].length)
    : html;

  // Older ACF content can end Qualifications with the next section's label.
  // Remove only a standalone trailing label, never an actual note paragraph.
  return omitTrailingNote
    ? content.replace(/<(p|h[1-6]|strong|b)\b[^>]*>\s*(?:<(?:strong|b|span)\b[^>]*>\s*)*Note\s*:?\s*(?:<\/(?:strong|b|span)>\s*)*<\/\1>\s*$/i, "")
    : content;
}

interface SingleCareerProps {
  defaultSlug?: string;
}

const sectionHeadings = [
  ["responsibilities", "Responsibilities"],
  ["requirements", "Requirements"],
  ["preferredQualifications", "Preferred Qualifications (Optional)"],
] as const;

const contentClassName = "space-y-6 text-[18px] leading-[29px] text-[#111111]/80 [&_h2]:font-semibold [&_h2]:text-[32px] [&_h3]:font-semibold [&_h3]:text-[24px] [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_li]:mb-2 [&_a]:text-[#217EB9] [&_a]:underline max-sm:text-[16px] max-sm:leading-[24px]";


const NAME_MAX = 100;
const MAX_CV_BYTES = 5 * 1024 * 1024;
const applicationEndpoint = import.meta.env.VITE_CAREERS_APPLICATIONS_URL || "/blog/wp-json/careers/v1/applications";
const normalizeWhitespace = (value: string) => value.replace(/\s+/g, " ").trim();

/**
 * final = false -> typing ke time (min-length ka error nahi dikhayega)
 * final = true  -> blur / submit ke time (full validation)
 */
const validateCareerName = (raw: string, final = false): string | undefined => {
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


const SingleCareer = ({ defaultSlug }: SingleCareerProps) => {
  const [applicationErrors, setApplicationErrors] = useState<Record<string, string>>({});
  const [applicationSubmitting, setApplicationSubmitting] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState<{ success: boolean; message: string } | null>(null);
  const applicationPending = useRef(false);
  const applicationController = useRef<AbortController | null>(null);
  const applicationRequest = useRef<{ signature: string; key: string } | null>(null);
  const applicationForm = useRef<HTMLFormElement>(null);
  const { slug } = useParams<{ slug: string }>();
  const activeSlug = slug || defaultSlug;

  useEffect(() => {
    setApplicationErrors({});
    setApplicationStatus(null);
    setApplicationSubmitting(false);
    applicationPending.current = false;
    applicationRequest.current = null;
    applicationForm.current?.reset();
    return () => {
      applicationController.current?.abort();
      applicationController.current = null;
    };
  }, [activeSlug]);

  const { jobs, loading, error, retry } = useCareerOpenings(activeSlug);
  const job = jobs.find((item) => item.slug === activeSlug);

  const handleApplicationSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (applicationPending.current || !job) return;
    const form = event.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement | null;
    if (nameInput) nameInput.value = normalizeWhitespace(nameInput.value);

    const data = new FormData(form);
    const errors: Record<string, string> = {};
    const name = normalizeWhitespace(String(data.get("name") ?? ""));
    const email = String(data.get("email") ?? "").trim();
    const portfolio = String(data.get("portfolio") ?? "").trim();
    const cvFile = data.get("cvFile");
    setApplicationStatus(null);

    const nameError = validateCareerName(name.trim(), true);
    if (nameError) errors.name = nameError;
    if (!email) errors.email = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Please enter a valid email address.";
    if (!portfolio) errors.portfolio = "Please enter your LinkedIn or portfolio link.";
    else {
      try {
        const url = new URL(portfolio);
        if (!["http:", "https:"].includes(url.protocol) || !url.hostname || url.username || url.password || portfolio.length > 2048) throw new Error();
      } catch { errors.portfolio = "Enter a complete URL starting with https:// or http://."; }
    }
    if (!(cvFile instanceof File) || !cvFile.size) errors.cvFile = "Please attach your CV.";
    else if (cvFile.size > MAX_CV_BYTES) errors.cvFile = "Your CV must not exceed 5 MB.";
    else if (!/\.(pdf|doc|docx)$/i.test(cvFile.name)) errors.cvFile = "Please attach a PDF, DOC, or DOCX file.";

    setApplicationErrors(errors);
    if (Object.keys(errors).length) {
      const firstInvalidField = form.elements.namedItem(Object.keys(errors)[0]);
      if (firstInvalidField instanceof HTMLElement) firstInvalidField.focus();
      return;
    }

    applicationPending.current = true;
    setApplicationSubmitting(true);
    const controller = new AbortController();
    applicationController.current = controller;
    const timeout = window.setTimeout(() => controller.abort(), 60000);
    try {
      const file = cvFile as File;
      const signature = JSON.stringify([job.id, name, email, portfolio, file.name, file.size, file.lastModified]);
      if (applicationRequest.current?.signature !== signature) {
        applicationRequest.current = { signature, key: crypto.randomUUID() };
      }
      data.set("name", name);
      data.set("email", email);
      data.set("portfolio", portfolio);
      data.set("jobId", String(job.id));
      data.set("requestKey", applicationRequest.current.key);
      const response = await fetch(applicationEndpoint, {
        method: "POST", body: data, credentials: "omit", signal: controller.signal,
      });
      // Let the browser set the multipart Content-Type and its file boundary.
      const result = await response.json().catch(() => null) as {
        success?: boolean; reference?: string; message?: string; data?: { fields?: Record<string, string> };
      } | null;
      if (applicationController.current !== controller) return;
      if (!response.ok || !result?.success) {
        if (result?.data?.fields) setApplicationErrors(result.data.fields);
        throw new Error(response.status === 404
          ? "Applications are not available yet. Please contact HR or try again later."
          : result?.message || "We could not save your application. Please try again.");
      }
      form.reset();
      applicationRequest.current = null;
      setApplicationErrors({});
      setApplicationStatus({ success: true, message: `${result.message || "Your application has been saved successfully."}${result.reference ? ` Reference: ${result.reference}.` : ""}` });
    } catch (error) {
      if (applicationController.current !== controller) return;
      setApplicationStatus({ success: false, message: controller.signal.aborted
        ? "The connection timed out. Please try again; retrying the same application will not create a duplicate."
        : error instanceof Error ? error.message : "Unable to save your application. Please try again." });
    } finally {
      window.clearTimeout(timeout);
      if (applicationController.current === controller) {
        applicationController.current = null;
        applicationPending.current = false;
        setApplicationSubmitting(false);
      }
    }
  };

  const clearApplicationError = (field: string) => {
    setApplicationErrors((current) => {
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  };

    const setNameError = (message?: string) => {
    setApplicationErrors((current) => {
      const next = { ...current };
      if (message) next.name = message;
      else delete next.name;
      return next;
    });
  };

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    const input = event.target;
    const raw = input.value;
    let value = raw;
    let message: string | undefined;

    if (raw !== raw.trimStart()) {
      // Pehla space type nahi hone dena
      value = raw.trimStart();
      message = "Name cannot start with a space.";
    } else {
      message = validateCareerName(raw, false);
    }

    if (value !== raw) input.value = value;
    setNameError(message);
  };

  const handleNameBlur = (event: FocusEvent<HTMLInputElement>) => {
    const cleaned = event.target.value.trim();
    event.target.value = cleaned;
    setNameError(validateCareerName(cleaned, true));
  };

  if (!job) {
    return (
      <>
        <Header />
        <main className="job-detail-page min-h-[60vh] flex flex-col items-center justify-center gap-6 px-5 py-20 text-center">
          <h1 className="font-['Instrument_Sans'] font-bold text-[48px] leading-[58px] text-[#111111] max-sm:text-[32px] max-sm:leading-[40px]">
            {loading ? "Loading job opening…" : error ? "Unable to load job opening" : "Job Opening Not Found"}
          </h1>
          {loading ? <CareerLoader label="Loading job details…" /> : (
            <p className="font-['DM_Sans'] text-[18px] leading-[29px] text-[#111111]/70 max-sm:text-[16px]">
              {error || "The position you're looking for doesn't exist or has been filled."}
            </p>
          )}
          {error && <button type="button" onClick={retry} className="rounded-full border border-[#217EB9] px-6 py-2 text-[#217EB9]">Try again</button>}
          <Link
            to="/careers"
            className="px-8 py-3 rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] font-medium text-[18px] text-white transition-all duration-300 hover:opacity-90"
          >
            Back to Careers
          </Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <main className="job-detail-page">
      {/************ Hero Banner *************/}
      <section className="abt-main-scn overflow-hidden relative ">
        <div className="container w-full max-w-[1720px] px-5 mx-auto max-sm:px-[15px]">
          <div className="abt_outer-main flex items-end pr-[87px] gap-[74px] max-xxl:pr-0 max-xl:gap-7.5 max-lg:gap-5">
            <div className="abt_lft-section w-[calc(100%-764px)] pt-[84px] pb-[126px] flex flex-col gap-5 max-xl:w-[calc(100%-630px)] max-xl:pb-[90px] max-lg:w-[calc(50%-10px)] max-lg:pb-[50px] max-lg:pt-[50px] max-md:w-full max-md:gap-[10px] max-md:pb-[50px] max-md:pt-[30px]">
              {Boolean(job.tags?.length) && (
                <ul aria-label="Job tags" className="flex flex-wrap gap-3 max-sm:gap-2">
                  {job.tags?.map((tag) => (
                    <li key={tag.id} className="tech-text_outer w-fit py-[15px] px-[31px] border border-[#01BDD0] rounded-full max-xl:py-2.5 max-xl:px-6 max-md:py-2 max-md:px-4 max-sm:py-[5px] max-sm:px-[15px]">
                      <span className="font-['Instrument_Sans'] not-italic font-normal text-[18px] leading-[120%] bg-gradient-to-r from-[#047AF9] to-[#00C3D3] bg-clip-text text-transparent max-xl:text-[16px] max-xl:leading-[20px] max-md:text-[14px] max-md:leading-[16px] max-sm:text-[12px] max-sm:leading-[14px]">
                        {tag.name}
                      </span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="visi_on-outer flex flex-col gap-4 max-sm:gap-2.5">
                <h1 className="font-['Instrument_Sans'] font-bold text-[64px] leading-[120%] text-[#111111] m-0 max-xl:text-[54px] max-xl:leading-[64px] max-lg:text-[44px] max-lg:leading-[54px] max-md:text-[36px] max-md:leading-[44px] max-sm:text-[32px] max-sm:leading-[40px] max-xs:text-[28px] max-xs:leading-[36px]">
                  {job.title}
                </h1>
                <div className="flex flex-wrap items-center gap-3 text-[15px] max-sm:gap-[5px]">
                  <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#217EB9]/15 bg-[#217EB9]/[4%] px-5 py-3 max-xl:p-[5px_10px] max-xl:rounded-[5px]">
                    <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">
                      Location:
                    </span>
                    <span className="text-[18px] leading-[29px] text-[#111111] font-semibold max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      {job.location}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#217EB9]/15 bg-[#217EB9]/[4%] px-5 py-3  max-xl:p-[5px_10px] max-xl:rounded-[5px]">
                    <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] ">
                      Job Type:
                    </span>
                    <span className="text-[18px] leading-[29px] text-[#111111] font-semibold max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      {job.jobType}
                    </span>
                  </div>

                  <div className="inline-flex items-center gap-2 rounded-[10px] border border-[#217EB9]/15 bg-[#217EB9]/[4%] px-5 py-3  max-xl:p-[5px_10px] max-xl:rounded-[5px]">
                    <span className="text-[18px] leading-[29px] text-[#111111]/80 max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]">
                      Experience:
                    </span>
                    <span className="text-[18px] leading-[29px] text-[#111111] max-md:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px] font-semibold">
                      {job.experience}
                    </span>
                  </div>
                </div>
                {/* Sanitized main-editor description; cards use the excerpt separately. */}
                {job.content && <div
                  className="font-['DM_Sans'] font-normal text-[20px] leading-[160%] text-[#111111cc] m-0 space-y-4 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-[#217EB9] [&_a]:underline max-lg:text-[18px] max-lg:leading-[26px] max-sm:text-[16px] max-sm:leading-[24px]"
                  dangerouslySetInnerHTML={{ __html: job.content }}
                />}
              </div>
            </div>

            <div className="abt_ryt-section relative z-[1] w-[690px] rounded-full flex items-center justify-center pt-[30px] px-[108px] max-xl:w-[600px] max-lg:w-[calc(50%-10px)] max-md:hidden">
              <div className="absolute top-0 left-1/2 w-[690px] h-[690px] max-xl:w-[600px] max-xl:h-[600px] max-lg:w-[470px] max-lg:h-[470px] bg-gradient-to-b from-[#0080BE] to-[rgba(0,128,190,0)] z-0 opacity-10 rounded-[500px] -translate-x-1/2"></div>
              <img
                src={caseBanner}
                alt={job.title}
                className="w-full h-full object-cover align-top aspect-[474/510]"
              />
            </div>
          </div>
        </div>
      </section>
      {/************* Hero Banner end *************/}

      <section
        className="relative w-full  py-[120px] text-[#111111] max-xl:py-[80px] max-lg:py-[70px] max-md:py-[50px] max-sm:py-[50px] bg-[#fff] z-[1]"
        style={{ fontFamily: "'DM Sans', sans-serif" }}
      >
        <div className="relative z-10 mx-auto w-full max-w-[1720px] px-5 max-sm:px-[15px]">
          <div className="flex flex-col gap-[60px] lg:flex-row lg:justify-between max-xl:gap-[40px] max-lg:gap-[20px] max-sm:gap-[15px]">
            {/* LEFT CONTENT */}
            <div className="w-full lg:w-[calc(100%-520px)] space-y-8 max-xl:lg:w-[calc(100%-470px)] max-sm:space-y-6">
              {/* Main Content */}
              <div className="space-y-6 text-[16px] leading-[26px] text-black max-sm:text-[15px] max-sm:leading-[24px]">
                {/* HTML is sanitized by wp_kses_post in the WordPress API. */}
                {sectionHeadings.map(([key, label]) => (
                  job.sections?.[key] ? (
                    <div key={key} className="space-y-3">
                      <h2 className="font-['Instrument_Sans'] text-[40px] font-semibold leading-[120%] text-[#111] max-xl:text-[34px] max-lg:text-[30px] max-md:text-[26px] max-sm:text-[22px] mb-[20px]">
                        {label}:
                      </h2>
                      <div className={contentClassName} dangerouslySetInnerHTML={{ __html: jobSectionContent(job.sections[key], label, key === "preferredQualifications" && Boolean(job.sections.note)) }} />
                    </div>
                  ) : null
                ))}

                {/* Note */}
                {job.sections?.note && <div className="space-y-2 rounded-[10px] border border-[#217EB9]/20 bg-[#217EB9]/[4%] p-[20px] max-lg:p-5 max-sm:rounded-[10px] max-sm:p-[15px]">
                  <h3 className="text-[32px] leading-[45px] font-semibold text-[#111111] max-lg:text-[26px] max-lg:leading-[34px] max-md:text-[22px] max-md:leading-[30px] max-sm:text-[22px]">
                    Note:
                  </h3>
                  <div className={contentClassName} dangerouslySetInnerHTML={{ __html: jobSectionContent(job.sections.note, "Note") }} />
                </div>}
              </div>
            </div>

            {/* RIGHT APPLICATION FORM */}
            <div className="w-full shrink-0 lg:w-[460px] max-xl:lg:w-[420px] ">
              <div className="sticky top-[100px] rounded-2xl border border-[#217EB9]/20 bg-gradient-to-b from-[#f8fbff] to-white p-[30px] shadow-[0_12px_35px_rgba(17,17,17,0.06)] max-xl:p-[30px] max-lg:p-[24px] max-sm:rounded-[10px] max-sm:p-[15px]">
                {/* Form Heading */}
                <div className="mb-4 flex items-start gap-4 max-sm:mb-[15px]">
                  <h2 className="m-0 font-['Clash_Display',sans-serif] text-[24px] font-medium leading-[32px] capitalize max-lg:text-[20px] max-lg:leading-[30px] max-md:text-[18px] max-md:leading-[28px] max-sm:text-[16px] max-sm:leading-[26px]">
                    Interested? <br /> Apply for this position:
                  </h2>
                </div>

                {/* Application Form */}
                <form
                  ref={applicationForm}
                  method="post"
                  encType="multipart/form-data"
                  id="cv"
                  noValidate
                  onSubmit={handleApplicationSubmit}
                  aria-busy={applicationSubmitting}
                  className="space-y-5"
                >
                  <fieldset disabled={applicationSubmitting} className="min-w-0 space-y-5 border-0 p-0">
                  <input type="hidden" name="position" value={job.title} />
                  <input type="hidden" name="career" value={job.title} />

                  {/* Name */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="name"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Your Name:
                    </label>

                    <input
                      type="text"
                      id="name"
                      name="name"
                      placeholder="John"
                      maxLength={NAME_MAX}
                      autoComplete="name"
                      aria-invalid={!!applicationErrors.name}
                      aria-describedby={applicationErrors.name ? "career-name-error" : undefined}
                      onChange={handleNameChange}
                      onBlur={handleNameBlur}
                      className={`h-[46px] w-full rounded-lg border-[0.5px] ${applicationErrors.name ? "border-red-500" : "border-[#217EB9]/[24%]"} bg-white/40 px-4 text-base font-normal text-[#111111] outline-none backdrop-blur-2xl transition-colors duration-300 placeholder:text-black/70 focus:border-[#217EB9] max-sm:h-11 max-sm:text-[15px]`}
                    />
                    {applicationErrors.name && <p id="career-name-error" className="text-sm text-red-600" role="alert">{applicationErrors.name}</p>}
                  </div>

                  {/* Email */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="email"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Your E-Mail:
                    </label>

                    <input
                      type="email"
                      id="email"
                      name="email"
                      placeholder="jdoe@sample.com"
                      maxLength={254}
                      aria-invalid={!!applicationErrors.email}
                      aria-describedby={applicationErrors.email ? "career-email-error" : undefined}
                      onChange={() => clearApplicationError("email")}
                      className={`h-[46px] w-full rounded-lg border-[0.5px] ${applicationErrors.email ? "border-red-500" : "border-[#217EB9]/[24%]"} bg-white/40 px-4 text-base font-normal text-[#111111] outline-none backdrop-blur-2xl transition-colors duration-300 placeholder:text-black/70 focus:border-[#217EB9] max-sm:h-11 max-sm:text-[15px]`}
                    />
                    {applicationErrors.email && <p id="career-email-error" className="text-sm text-red-600" role="alert">{applicationErrors.email}</p>}
                  </div>

                  {/* Portfolio */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="portfolio"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Linkedin or Portfolio Link:
                    </label>

                    <input
                      type="text"
                      id="portfolio"
                      name="portfolio"
                      placeholder="https://"
                      maxLength={2048}
                      aria-invalid={!!applicationErrors.portfolio}
                      aria-describedby={applicationErrors.portfolio ? "career-portfolio-error" : undefined}
                      onChange={() => clearApplicationError("portfolio")}
                      className={`h-[46px] w-full rounded-lg border-[0.5px] ${applicationErrors.portfolio ? "border-red-500" : "border-[#217EB9]/[24%]"} bg-white/40 px-4 text-base font-normal text-[#111111] outline-none backdrop-blur-2xl transition-colors duration-300 placeholder:text-black/70 focus:border-[#217EB9] max-sm:h-11 max-sm:text-[15px]`}
                    />
                    {applicationErrors.portfolio && <p id="career-portfolio-error" className="text-sm text-red-600" role="alert">{applicationErrors.portfolio}</p>}
                  </div>

                  {/* CV Upload */}
                  <div className="space-y-1.5 max-sm:mb-[15px]">
                    <label
                      htmlFor="cvFile"
                      className="block text-base font-normal text-[#111111]"
                    >
                      Attach CV:
                    </label>

                    <input
                      id="cvFile"
                      type="file"
                      name="cvFile"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      aria-invalid={!!applicationErrors.cvFile}
                      aria-describedby={applicationErrors.cvFile ? "career-cv-help career-cv-error" : "career-cv-help"}
                      onChange={() => clearApplicationError("cvFile")}
                      className="cursor-pointer block w-full text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#217EB9]/10 file:px-4 file:py-2.5 file:text-xs file:font-semibold file:text-[#016bd2] hover:file:bg-[#217EB9]/20"
                    />
                    <p id="career-cv-help" className="text-xs text-[#111111]/60">PDF, DOC, or DOCX. Maximum 5 MB.</p>
                    {applicationErrors.cvFile && <p id="career-cv-error" className="text-sm text-red-600" role="alert">{applicationErrors.cvFile}</p>}
                  </div>

                  {/* Submit */}
                  <div className="pt-3 max-sm:pt-[0]">
                    <button
                      type="submit"
                      disabled={applicationSubmitting}
                      className="flex w-full cursor-pointer items-center justify-center rounded-full bg-gradient-to-r from-[#047AF9] to-[#00C3D3] px-8 py-3 text-[18px] font-medium leading-normal text-white transition-all duration-300 hover:from-[#217EB9] hover:to-[#00BFD0] max-lg:py-[9px] max-lg:text-[16px] max-lg:leading-[24px] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                      {applicationSubmitting ? "Saving application…" : "Submit"}
                    </button>
                  </div>
                  </fieldset>
                  {applicationStatus && <p role={applicationStatus.success ? "status" : "alert"} className={`text-sm ${applicationStatus.success ? "text-green-700" : "text-red-600"}`}>{applicationStatus.message}</p>}
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </>
  );
};

export default SingleCareer;
