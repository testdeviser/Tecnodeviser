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

const InterestIcon = ({
  type,
}: {
  type: string;
}) => {
  switch (type) {
    case "websites":
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="4"
            y="5"
            width="24"
            height="22"
            rx="3"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M4 11H28"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M12 17L9 20L12 23M20 17L23 20L20 23M18 16L14 24"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "mobile-app":
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="10"
            y="3"
            width="12"
            height="26"
            rx="2.5"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M13 7H19"
            stroke="currentColor"
            strokeWidth="1.8"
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
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M9 7L16 3L23 7L16 11L9 7Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          <path
            d="M9 13L16 17L23 13M9 19L16 23L23 19"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          <path
            d="M9 7V25L16 29L23 25V7"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "ui-ux-design":
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <rect
            x="8"
            y="5"
            width="16"
            height="22"
            rx="4"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M16 5V12M16 20V27M5 11V21M27 11V21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case "ai-solutions":
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M11 7C11 4.8 12.8 3 15 3C17.2 3 19 4.8 19 7C22.3 7 25 9.7 25 13C25 14.3 24.6 15.5 23.9 16.5C25.2 17.5 26 19 26 20.7C26 23.6 23.6 26 20.7 26H20C19.2 28.3 17 30 14.4 30C11.2 30 8.6 27.5 8.5 24.3C6 23.6 4 21.3 4 18.6C4 16.8 4.8 15.2 6.1 14.1C5.4 13.2 5 12.1 5 11C5 8.2 7.2 6 10 6C10.4 6 10.7 6 11 6.1"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "marketing":
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 16L21 7V25L5 16Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />

          <path
            d="M21 11C24 11 26 13 26 16C26 19 24 21 21 21"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />

          <path
            d="M8 18L11 27H15L12 16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );

    case "other":
      return (
        <svg
          width="30"
          height="30"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="16"
            cy="16"
            r="11"
            stroke="currentColor"
            strokeWidth="1.8"
          />

          <path
            d="M16 10V22M10 16H22"
            stroke="currentColor"
            strokeWidth="1.8"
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
    useState<ContactFormData>(
      initialFormData,
    );

  const [errors, setErrors] =
    useState<ContactFormErrors>({});

  const [
    isSubmitting,
    setIsSubmitting,
  ] = useState(false);

  const [
    statusMessage,
    setStatusMessage,
  ] = useState("");

  const [
    submitSucceeded,
    setSubmitSucceeded,
  ] = useState(false);

  useEffect(() => {
    if (!statusMessage) {
      return;
    }

    const timer = setTimeout(() => {
      setStatusMessage("");
      setSubmitSucceeded(false);
    }, 5000);

    return () =>
      clearTimeout(timer);
  }, [statusMessage]);

  const handleInterestChange = (
    value: string,
  ) => {
    setFormData((prev) => {
      const selected =
        prev.interests.includes(value);

      const newInterests = selected
        ? prev.interests.filter(
            (item) => item !== value,
          )
        : [...prev.interests, value];

      return {
        ...prev,
        interests: newInterests,

        otherInterest:
          value === "other" && selected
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

  const handleChange = (
    ev: ChangeEvent<
      HTMLInputElement |
      HTMLTextAreaElement
    >,
  ) => {
    const field =
      ev.target
        .name as Exclude<
        keyof ContactFormData,
        "interests"
      >;

    setFormData((prev) => ({
      ...prev,
      [field]: ev.target.value,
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

  const validateForm =
    (): ContactFormErrors => {
      const newErrors: ContactFormErrors =
        {};

      const nameRx =
        /^[a-zA-Z\s.'-]+$/;

      const emailRx =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      const phoneRx =
        /^[0-9+\-\s()]{7,15}$/;

      if (
        formData.interests.length === 0
      ) {
        newErrors.interests =
          "Please select at least one service.";
      }

      if (
        formData.interests.includes(
          "other",
        ) &&
        !formData.otherInterest.trim()
      ) {
        newErrors.otherInterest =
          "Please specify your requirement.";
      }

      if (!formData.name.trim()) {
        newErrors.name =
          "Name is required.";
      } else if (
        formData.name.trim().length < 2
      ) {
        newErrors.name =
          "Name must contain at least 2 characters.";
      } else if (
        !nameRx.test(
          formData.name.trim(),
        )
      ) {
        newErrors.name =
          "Please enter a valid name.";
      }

      if (!formData.email.trim()) {
        newErrors.email =
          "Email is required.";
      } else if (
        !emailRx.test(
          formData.email.trim(),
        )
      ) {
        newErrors.email =
          "Please enter a valid email address.";
      }

      if (!formData.phone.trim()) {
        newErrors.phone =
          "Phone number is required.";
      } else if (
        !phoneRx.test(
          formData.phone.trim(),
        )
      ) {
        newErrors.phone =
          "Please enter a valid phone number.";
      }

      if (!formData.message.trim()) {
        newErrors.message =
          "Message is required.";
      } else if (
        formData.message.trim()
          .length < 10
      ) {
        newErrors.message =
          "Message must contain at least 10 characters.";
      }

      return newErrors;
    };

  const handleSubmit = async (
    ev: FormEvent<HTMLFormElement>,
  ) => {
    ev.preventDefault();

    const validationErrors =
      validateForm();

    if (
      Object.keys(
        validationErrors,
      ).length > 0
    ) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setStatusMessage("");
    setSubmitSucceeded(false);

    try {
      /*
       * Important:
       *
       * Replace "other" with the text
       * entered by the user.
       *
       * We DO NOT send otherInterest
       * separately to the backend.
       */

      const finalInterests =
      formData.interests.map((interest) => {
        if (interest === "other") {
          return formData.otherInterest.trim();
        }

        return interest;
      });

      const payload = {
        interests: finalInterests,

        name:
          formData.name.trim(),

        email:
          formData.email.trim(),

        phone:
          formData.phone.trim(),

        message:
          formData.message.trim(),
      };

      console.log(
        "Sending:",
        payload,
      );

      const res = await fetch(
        "/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type":
              "application/json",
          },

          body: JSON.stringify(
            payload,
          ),
        },
      );

      const result = (await res
        .json()
        .catch(
          () => null,
        )) as {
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

      setFormData(
        initialFormData,
      );
    } catch (error) {
      console.error(error);

      setSubmitSucceeded(false);

      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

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
      <div className="container relative z-10 mx-auto px-4 max-lg:max-w-full">
        <div
          className="
            flex
            items-center
            justify-between
            gap-[52px]
            max-xl:gap-[30px]
            max-md:flex-col
            max-sm:gap-[15px]
          "
        >
          {/* LEFT */}

          <div
            className="
              flex
              w-[722px]
              flex-col
              gap-11
              max-xl:w-[calc(50%-15px)]
              max-xl:gap-[30px]
              max-md:w-full
            "
          >
            <div className="flex flex-col gap-4">
              <h2
                className="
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
                Ready to Build
                Something For Grow Your
                Business?
              </h2>

              <p
                className="
                  font-dm
                  text-[18px]
                  leading-[29px]
                  text-white
                  max-sm:text-[16px]
                "
              >
                Whether you have a
                clear brief or just an
                idea we'd love to hear
                from you. Tell us what
                you're working on and
                we'll come back with a
                plan, a timeline, and a
                straight answer.
              </p>
            </div>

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

          {/* RIGHT */}

          <div
            className="
              w-[calc(100%_-_774px)]
              rounded-2xl
              bg-white
              p-10
              max-xl:w-[calc(50%-15px)]
              max-lg:p-[20px]
              max-md:w-full
              max-sm:p-[15px]
              max-sm:rounded-[10px]
            "
          >
            <form
              onSubmit={
                handleSubmit
              }
              noValidate
            >
              <div
                className="
                  flex
                  flex-col
                  gap-5
                "
              >
                <div className="flex items-center gap-2">
                  <h3
                    className="
                      font-instrument
                      text-[24px]
                      font-semibold
                      text-[#111]
                    "
                  >
                    You are interested
                    in
                  </h3>

                  <span className="h-[1px] flex-1 bg-[#E5E5E5]" />
                </div>

                {/* INTERESTS */}

                <div>
                  <div
                    className="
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
                            key={
                              item.value
                            }
                            className={`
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

                              max-lg:w-[calc(25%_-_12px)]
                              max-sm:w-[calc(33.333%_-_6px)]

                              ${
                                isSelected
                                  ? "border-[#3578F1] bg-[#EEF7FC] text-[#217EB9]"
                                  : "border-transparent bg-[rgba(33,126,185,0.08)] text-[#111]"
                              }
                            `}
                          >
                            <input
                              type="checkbox"
                              name="interests"
                              value={
                                item.value
                              }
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

                            {isSelected && (
                              <span
                                className="
                                  absolute
                                  top-[5px]
                                  right-[5px]
                                  flex
                                  h-[17px]
                                  w-[17px]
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

                            <InterestIcon
                              type={
                                item.value
                              }
                            />

                            <p className="font-dm text-[12px] text-[#111]">
                              {
                                item.label
                              }
                            </p>
                          </label>
                        );
                      },
                    )}
                  </div>

                  {errors.interests && (
                    <p className="mt-2 text-sm text-red-500">
                      {
                        errors.interests
                      }
                    </p>
                  )}
                </div>

                {/* OTHER TEXT BOX */}

                {formData.interests.includes(
                  "other",
                ) && (
                  <div>
                    <input
                      type="text"
                      name="otherInterest"
                      value={
                        formData.otherInterest
                      }
                      onChange={
                        handleChange
                      }
                      placeholder="Please specify your requirement"
                      className={inputCls(
                        "otherInterest",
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

                {/* NAME EMAIL PHONE */}

                <div
                  className="
                    grid
                    grid-cols-3
                    gap-3
                    max-lg:grid-cols-1
                  "
                >
                  <div>
                    <input
                      type="text"
                      name="name"
                      value={
                        formData.name
                      }
                      onChange={
                        handleChange
                      }
                      placeholder="Name"
                      autoComplete="name"
                      className={inputCls(
                        "name",
                      )}
                    />

                    {errors.name && (
                      <p className="mt-1 text-sm text-red-500">
                        {
                          errors.name
                        }
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="email"
                      name="email"
                      value={
                        formData.email
                      }
                      onChange={
                        handleChange
                      }
                      placeholder="Email"
                      autoComplete="email"
                      className={inputCls(
                        "email",
                      )}
                    />

                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">
                        {
                          errors.email
                        }
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      type="tel"
                      name="phone"
                      value={
                        formData.phone
                      }
                      onChange={
                        handleChange
                      }
                      placeholder="Ph No."
                      autoComplete="tel"
                      className={inputCls(
                        "phone",
                      )}
                    />

                    {errors.phone && (
                      <p className="mt-1 text-sm text-red-500">
                        {
                          errors.phone
                        }
                      </p>
                    )}
                  </div>
                </div>

                {/* MESSAGE */}

                <div>
                  <textarea
                    name="message"
                    value={
                      formData.message
                    }
                    onChange={
                      handleChange
                    }
                    placeholder="Write a message"
                    className={`${inputCls(
                      "message",
                    )} h-[120px] resize-none`}
                  />

                  {errors.message && (
                    <p className="mt-1 text-sm text-red-500">
                      {
                        errors.message
                      }
                    </p>
                  )}
                </div>

                {/* SUBMIT */}

                <div className="flex flex-col items-center">
                  <button
                    type="submit"
                    disabled={
                      isSubmitting
                    }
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
                      {
                        statusMessage
                      }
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