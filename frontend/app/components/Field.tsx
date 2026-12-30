"use client";
import { useId, useState, type InputHTMLAttributes } from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string };

export default function Field({ label, error, type = "text", ...inputProps }: Props) {
  const [show, setShow] = useState(false);
  const id = useId();
  const isPassword = type === "password";

  return (
    <div className="text-xs">
      <label htmlFor={id} className="font-bold">{label}</label>
      <div className={`mt-2 flex items-center rounded-xl border px-3 ${error ? "border-red-500" : "border-gray-300"}`}>
        <input
          id={id}
          type={isPassword && show ? "text" : type}
          aria-invalid={!!error}
          className="w-full min-w-0 bg-transparent py-3 text-sm outline-none"
          {...inputProps}
        />
        {isPassword && (
          <button type="button" onClick={() => setShow(!show)} className="text-gray-500">
            {show ? "Hide" : "Show"}
          </button>
        )}
      </div>
      {error && <p role="alert" className="mt-1 text-red-600">{error}</p>}
    </div>
  );
}
