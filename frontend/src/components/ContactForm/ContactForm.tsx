import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";

import { readyBg, readyLeftImg } from "../../assets/images";

interface ContactFormData {
  interests: string[];
  otherInterest: string;
  name: string;
  email: string;
  phone: string;
  message: string;
}

type ContactFormErrors = Partial<
  Record<keyof ContactFormData, string>
>;

const initialFormData: ContactFormData = {
  interests: [],
  otherInterest: "",
  name: "",
  email: "",
  phone: "",
  message: "",
};

const interestOptions = [
  {
    value: "websites",
    label: "Websites",
  },
  {
    value: "mobile-app",
    label: "Mobile App",
  },
  {
    value: "branding",
    label: "Branding",
  },
  {
    value: "ui-ux-design",
    label: "UI/UX Design",
  },
  {
    value: "ai-solutions",
    label: "AI Solutions",
  },
  {
    value: "marketing",
    label: "Marketing",
  },
  {
    value: "other",
    label: "Other",
  },
];

/* ---------------------------------
   Service icons
---------------------------------- */

const InterestIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "websites":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="5"
            width="24"
            height="22"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.7"
          />

          <path
            d="M4 11H28"
            stroke="currentColor"
            strokeWidth="1.7"
          />

          <path
            d="M12 17L9 20L12 23"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M20 17L23 20L20 23"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M18 16L14 24"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "mobile-app":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="10"
            y="3"
            width="12"
            height="26"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.7"
          />

          <path
            d="M13 7H19"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          <circle
            cx="16"
            cy="25"
            r="1"
            fill="currentColor"
          />
        </svg>
      );

    case "branding":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M9 7L16 3L23 7L16 11L9 7Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          <path
            d="M9 13L16 17L23 13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          <path
            d="M9 19L16 23L23 19"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          <path
            d="M9 7V25L16 29L23 25V7"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ui-ux-design":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <rect
            x="9"
            y="6"
            width="14"
            height="20"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.7"
          />

          <path
            d="M16 6V13"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          <path
            d="M16 19V26"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          <path
            d="M6 10V22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          <path
            d="M26 10V22"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ai-solutions":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M12 6C12 3.8 13.8 2 16 2C18.2 2 20 3.8 20 6C22.8 6 25 8.2 25 11C25 12.3 24.5 13.5 23.7 14.4C25.1 15.4 26 17 26 19C26 21.8 23.8 24 21 24H20C20 27.3 17.3 30 14 30C10.7 30 8 27.3 8 24C5.8 23.3 4 21.2 4 18.8C4 16.8 5.1 15 6.7 14C5.7 13 5 11.6 5 10C5 7.2 7.2 5 10 5C10.7 5 11.3 5.1 12 5.4"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          <path
            d="M13 10C13 12 14.5 13.5 16.5 13.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          <path
            d="M13 20C15 20 16.5 18.5 16.5 16.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    case "marketing":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5 16L20 7V25L5 16Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />

          <path
            d="M20 11C23 11 25 13 25 16C25 19 23 21 20 21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          <path
            d="M8 18L11 27H15L12 16"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "other":
      return (
        <svg
          width="28"
          height="28"
          viewBox="0 0 32 32"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <circle
            cx="16"
            cy="16"
            r="10"
            stroke="currentColor"
            strokeWidth="1.7"
          />

          <path
            d="M16 11V21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />

          <path
            d="M11 16H21"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      return null;
  }
};

const ContactForm = () => {
  const [formData, setFormData] =
    useState<ContactFormData>(initialFormData);

  const [errors, setErrors] =
    useState<ContactFormErrors>({});

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  const [statusMessage, setStatusMessage] =
    useState("");

  const [submitSucceeded, setSubmitSucceeded] =
    useState(false);

  /* ---------------------------------
     Hide status after 5 seconds
  ---------------------------------- */

  useEffect(() => {
    if (!statusMessage) return;

    const timer = setTimeout(() => {
      setStatusMessage("");
      setSubmitSucceeded(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, [statusMessage]);

  /* ---------------------------------
     Interest checkbox handler
  ---------------------------------- */

  const handleInterestChange = (value: string) => {
    setFormData((prev) => {
      const isAlreadySelected =
        prev.interests.includes(value);

      const updatedInterests = isAlreadySelected
        ? prev.interests.filter(
            (interest) => interest !== value,
          )
        : [...prev.interests, value];

      return {
        ...prev,
        interests: updatedInterests,

        // Clear Other input if Other is unchecked
        otherInterest:
          value === "other" && isAlreadySelected
            ? ""
            : prev.otherInterest,
      };
    });

    setErrors((prev) => ({
      ...prev,
      interests: undefined,
      otherInterest: undefined,
    }));

    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  /* ---------------------------------
     Normal input handler
  ---------------------------------- */

  const handleChange = (
    ev: ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >,
  ) => {
    const field = ev.target
      .name as Exclude<
      keyof ContactFormData,
      "interests"
    >;

    const value = ev.target.value;

    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (errors[field]) {
      setErrors((prev) => ({
        ...prev,
        [field]: undefined,
      }));
    }

    setStatusMessage("");
    setSubmitSucceeded(false);
  };

  /* ---------------------------------
     Validation
  ---------------------------------- */

  const validateForm = (): ContactFormErrors => {
    const newErrors: ContactFormErrors = {};

    const nameRx = /^[a-zA-Z\s.'-]+$/;

    const emailRx =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phoneRx =
      /^[0-9+\-\s()]{7,15}$/;

    // Interests
    if (formData.interests.length === 0) {
      newErrors.interests =
        "Please select at least one service.";
    }

    // Other
    if (
      formData.interests.includes("other") &&
      !formData.otherInterest.trim()
    ) {
      newErrors.otherInterest =
        "Please tell us what you're interested in.";
    }

    // Name
    if (!formData.name.trim()) {
      newErrors.name = "Name is required.";
    } else if (
      formData.name.trim().length < 2
    ) {
      newErrors.name =
        "Name must contain at least 2 characters.";
    } else if (
      !nameRx.test(formData.name.trim())
    ) {
      newErrors.name =
        "Please enter a valid name.";
    }

    // Email
    if (!formData.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !emailRx.test(formData.email.trim())
    ) {
      newErrors.email =
        "Please enter a valid email address.";
    }

    // Phone
    if (!formData.phone.trim()) {
      newErrors.phone =
        "Phone number is required.";
    } else if (
      !phoneRx.test(formData.phone.trim())
    ) {
      newErrors.phone =
        "Please enter a valid phone number.";
    }

    // Message
    if (!formData.message.trim()) {
      newErrors.message =
        "Message is required.";
    } else if (
      formData.message.trim().length < 10
    ) {
      newErrors.message =
        "Message must contain at least 10 characters.";
    }

    return newErrors;
  };

  /* ---------------------------------
     Submit
  ---------------------------------- */

  const handleSubmit = async (
    ev: FormEvent<HTMLFormElement>,
  ) => {
    ev.preventDefault();

    const validationErrors =
      validateForm();

    if (
      Object.keys(validationErrors).length > 0
    ) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(formData),
      });

      const result = (await res
        .json()
        .catch(() => null)) as {
        message?: string;
      } | null;

      if (!res.ok) {
        throw new Error(
          result?.message ||
            "Unable to submit the form.",
        );
      }

      setSubmitSucceeded(true);

      setStatusMessage(
        result?.message ||
          "Your message has been submitted successfully.",
      );

      setFormData(initialFormData);
    } catch (err) {
      setSubmitSucceeded(false);

      setStatusMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ---------------------------------
     Input classes
  ---------------------------------- */

  const inputCls = (
    field: keyof ContactFormData,
  ) => `
    w-full
    rounded-lg
    border
    px-5
    py-4
    font-dm
    text-[14px]
    text-[#111111]
    outline-none
    transition
    placeholder:text-[#333333]
    max-lg:py-[10px]
    ${
      errors[field]
        ? "border-red-500 focus:border-red-500"
        : "border-[#BFD9EB] focus:border-[#3578F1]"
    }
  `;

  return (
    <section
      className="
        our_ready-section
        relative
        bg-cover
        bg-center
        bg-no-repeat
        py-[120px]
        before:absolute
        before:inset-0
        before:h-full
        before:w-full
        before:bg-[rgba(33,126,185,0.4)]
        before:content-['']
        before:backdrop-blur-[12px]
        max-xl:py-[100px]
        max-lg:py-[90px]
        max-md:py-[70px]
        max-sm:py-[50px]
      "
      style={{
        backgroundImage: `url(${readyBg})`,
      }}
    >
      <div className="container relative z-10 mx-auto px-4">
        <div
          className="
            flex
            items-center
            justify-between
            gap-[52px]
            max-xl:gap-[30px]
            max-md:flex-col
          "
        >
          {/* ---------------------------
              LEFT SIDE
          ---------------------------- */}

          <div
            className="
              lf_ready-div
              flex
              w-[722px]
              flex-col
              gap-11
              max-xl:w-[calc(50%-15px)]
              max-xl:gap-[30px]
              max-lg:gap-[20px]
              max-md:w-full
              max-sm:gap-[15px]
            "
          >
            <div className="title_glb-div flex flex-col gap-4">
              <h2
                className="
                  glb_sc-hd
                  font-instrument
                  text-[52px]
                  leading-[62px]
                  font-bold
                  capitalize
                  text-white
                  max-xl:text-[44px]
                  max-xl:leading-[54px]
                  max-lg:text-[38px]
                  max-lg:leading-[48px]
                  max-md:text-[32px]
                  max-md:leading-[40px]
                  max-sm:text-[26px]
                  max-sm:leading-[34px]
                "
              >
                Ready to Build Something For Grow
                Your Business?
              </h2>

              <p
                className="
                  font-dm
                  text-[18px]
                  leading-[29px]
                  font-normal
                  text-white
                  max-md:leading-[26px]
                  max-sm:text-[16px]
                  max-sm:leading-[24px]
                "
              >
                Whether you have a clear brief or
                just an idea we'd love to hear from
                you. Tell us what you're working on
                and we'll come back with a plan, a
                timeline, and a straight answer.
              </p>
            </div>

            <div className="img_lf-rd">
              <img
                src={readyLeftImg}
                alt="Ready to build"
                className="
                  w-full
                  rounded-2xl
                  object-cover
                  max-sm:rounded-[10px]
                "
              />
            </div>
          </div>

          {/* ---------------------------
              RIGHT SIDE
          ---------------------------- */}

          <div
            className="
              rt_ready-div
              w-[calc(100%_-_774px)]
              rounded-2xl
              bg-white
              p-10
              max-xl:w-[calc(50%-15px)]
              max-lg:p-[20px]
              max-md:w-full
              max-sm:rounded-[10px]
              max-sm:p-[15px]
            "
          >
            <form
              onSubmit={handleSubmit}
              noValidate
            >
              <div
                className="
                  ready_build-form
                  flex
                  flex-col
                  gap-5
                  max-sm:gap-[12px]
                "
              >
                {/* Heading */}

                <div className="hd_frm-div flex items-center gap-2">
                  <h3
                    className="
                      font-instrument
                      text-[24px]
                      leading-[29px]
                      font-semibold
                      text-[#111111]
                      max-lg:text-[22px]
                      max-sm:text-[20px]
                    "
                  >
                    You are interested in
                  </h3>

                  <span
                    className="
                      h-[1px]
                      flex-1
                      bg-[#E5E5E5]
                    "
                  />
                </div>

                {/* ---------------------------
                    INTEREST CHECKBOX CARDS
                ---------------------------- */}

                <div>
                  <div
                    className="
                      int_box-row
                      flex
                      flex-wrap
                      gap-4
                      max-sm:gap-2
                    "
                  >
                    {interestOptions.map(
                      (item) => {
                        const isSelected =
                          formData.interests.includes(
                            item.value,
                          );

                        return (
                          <label
                            key={item.value}
                            className={`
                              intr_bx-col
                              relative
                              flex
                              min-h-[78px]
                              w-[calc(20%_-_12.8px)]
                              cursor-pointer
                              select-none
                              flex-col
                              items-center
                              justify-center
                              gap-1
                              rounded-lg
                              border
                              p-[10px]
                              text-center
                              transition-all
                              duration-200

                              max-lg:w-[calc(25%_-_12px)]
                              max-sm:w-[calc(33.333%_-_6px)]
                              max-xs:w-[calc(50%_-_4px)]

                              ${
                                isSelected
                                  ? "border-[#3578F1] bg-[#EEF7FC] text-[#111111] shadow-sm"
                                  : "border-transparent bg-[rgba(33,126,185,0.08)] text-[#111111] hover:border-[#B6D7EB]"
                              }
                            `}
                          >
                            {/* Actual checkbox */}

                            <input
                              type="checkbox"
                              name="interests"
                              value={item.value}
                              checked={
                                isSelected
                              }
                              onChange={() =>
                                handleInterestChange(
                                  item.value,
                                )
                              }
                              className="sr-only"
                            />

                            {/* Optional selected tick */}

                            {isSelected && (
                              <span
                                className="
                                  absolute
                                  top-[5px]
                                  right-[5px]
                                  flex
                                  h-[16px]
                                  w-[16px]
                                  items-center
                                  justify-center
                                  rounded-full
                                  bg-[#3578F1]
                                  text-[10px]
                                  text-white
                                "
                              >
                                ✓
                              </span>
                            )}

                            <span
                              className={`
                                transition-colors
                                ${
                                  isSelected
                                    ? "text-[#217EB9]"
                                    : "text-[#111111]"
                                }
                              `}
                            >
                              <InterestIcon
                                type={
                                  item.value
                                }
                              />
                            </span>

                            <p
                              className="
                                font-dm
                                text-[12px]
                                leading-[16px]
                                font-normal
                              "
                            >
                              {item.label}
                            </p>
                          </label>
                        );
                      },
                    )}
                  </div>

                  {errors.interests && (
                    <p className="mt-2 text-sm text-red-500">
                      {errors.interests}
                    </p>
                  )}
                </div>

                {/* ---------------------------
                    OTHER INPUT
                ---------------------------- */}

                {formData.interests.includes(
                  "other",
                ) && (
                  <div className="ready_field-div">
                    <input
                      type="text"
                      name="otherInterest"
                      value={
                        formData.otherInterest
                      }
                      onChange={handleChange}
                      placeholder="Please specify your requirement"
                      className={inputCls(
                        "otherInterest",
                      )}
                      aria-invalid={Boolean(
                        errors.otherInterest,
                      )}
                    />

                    {errors.otherInterest && (
                      <p className="mt-1 text-sm text-red-500">
                        {
                          errors.otherInterest
                        }
                      </p>
                    )}
                  </div>
                )}

                {/* ---------------------------
                    NAME / EMAIL / PHONE
                ---------------------------- */}

                <div
                  className="
                    grid
                    grid-cols-3
                    gap-3
                    max-lg:grid-cols-1
                  "
                >
                  {/* Name */}

                  <div className="ready_field-div">
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Name"
                      autoComplete="name"
                      className={inputCls(
                        "name",
                      )}
                      aria-invalid={Boolean(
                        errors.name,
                      )}
                    />

                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}

                  <div className="ready_field-div">
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Email"
                      autoComplete="email"
                      className={inputCls(
                        "email",
                      )}
                      aria-invalid={Boolean(
                        errors.email,
                      )}
                    />

                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Phone */}

                  <div className="ready_field-div">
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="Ph No."
                      autoComplete="tel"
                      className={inputCls(
                        "phone",
                      )}
                      aria-invalid={Boolean(
                        errors.phone,
                      )}
                    />

                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-500">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* ---------------------------
                    MESSAGE
                ---------------------------- */}

                <div className="ready_field-div">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write a message"
                    className={`${inputCls(
                      "message",
                    )} h-[120px] resize-none`}
                    aria-invalid={Boolean(
                      errors.message,
                    )}
                  />

                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* ---------------------------
                    SUBMIT
                ---------------------------- */}

                <div className="ready_field-submit flex flex-col items-center">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="
                      min-w-[154px]
                      cursor-pointer
                      rounded-full
                      bg-gradient-to-r
                      from-[#3578F1]
                      to-[#00BFD0]
                      px-8
                      py-3
                      font-medium
                      text-white
                      transition
                      hover:opacity-90
                      disabled:cursor-not-allowed
                      disabled:opacity-60
                      max-lg:px-[25px]
                      max-lg:py-[10px]
                    "
                  >
                    {isSubmitting
                      ? "Submitting..."
                      : "Submit"}
                  </button>

                  {statusMessage && (
                    <p
                      className={`mt-3 text-center text-sm ${
                        submitSucceeded
                          ? "text-green-600"
                          : "text-red-500"
                      }`}
                    >
                      {statusMessage}
                    </p>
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