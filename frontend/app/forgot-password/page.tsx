"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { ForgotPasswordForm } from "../schemas/auth";

const resolver = classValidatorResolver(ForgotPasswordForm);

export default function ForgotPasswordPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotPasswordForm>({
    resolver,
    defaultValues: { email: "" },
  });

  const onSubmit = () => alert("Email is valid. Ready to send to backend.");

  return (
    <AuthShell>
      <p className="text-xs font-bold text-[#ff6b47]">ACCOUNT RECOVERY</p>
      <h2 className="mt-2 text-3xl font-bold">Forgot your password?</h2>
      <p className="mt-2 text-xs text-gray-500">Enter your email address and we&apos;ll send you a link to reset it.</p>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <Field label="Email address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
        <button type="submit" className="w-full rounded-xl bg-[#ff6b47] py-3">Send reset link →</button>
      </form>

      <p className="mt-4 text-center text-xs">
        Remembered it? <Link href="/login" className="font-bold underline">Back to sign in</Link>
      </p>
    </AuthShell>
  );
}
