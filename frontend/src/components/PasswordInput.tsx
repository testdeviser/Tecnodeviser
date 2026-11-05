import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type">;

export default function PasswordInput(props: PasswordInputProps) {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <span className="password-field">
      <input {...props} type={isVisible ? "text" : "password"} />
      <button
        type="button"
        className="password-visibility-icon"
        aria-label={isVisible ? "Hide password" : "Show password"}
        onMouseEnter={() => setIsVisible(true)}
        onMouseLeave={() => setIsVisible(false)}
        onFocus={() => setIsVisible(true)}
        onBlur={() => setIsVisible(false)}
      >
        {isVisible ? <EyeOff size={20} /> : <Eye size={20} />}
      </button>
    </span>
  );
}
