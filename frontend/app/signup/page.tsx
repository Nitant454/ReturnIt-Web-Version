"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { SignupForm } from "../schemas/auth";

const resolver = classValidatorResolver(SignupForm);

export default function SignupPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<SignupForm>({
    resolver,
    defaultValues: { firstName: "", lastName: "", email: "", password: "", agree: false },
  });

  const onSubmit = () => alert("Account details are valid. Ready to send to backend.");

  return (
    <AuthShell>
      <p className="text-xs font-bold text-[#ff6b47]">JOIN RETURNIT</p>
      <h2 className="mt-2 text-3xl font-bold">Create your account.</h2>
      <p className="mt-2 text-xs text-gray-500">One account works across the ReturnIt website and mobile app.</p>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-3">
        <div className="grid grid-cols-2 gap-3">
          <Field label="First name" placeholder="Maya" error={errors.firstName?.message} {...register("firstName")} />
          <Field label="Last name" placeholder="Kim" error={errors.lastName?.message} {...register("lastName")} />
        </div>
        <Field label="Email address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
        <Field label="Password" type="password" placeholder="At least 8 characters" error={errors.password?.message} {...register("password")} />
        <div className="text-xs">
          <label className="flex gap-2">
            <input type="checkbox" {...register("agree")} />
            I agree to ReturnIt&apos;s Terms of Service, Privacy Policy, and Community Guidelines.
          </label>
          {errors.agree && <p role="alert" className="mt-1 text-red-600">{errors.agree.message}</p>}
        </div>
        <button type="submit" className="w-full rounded-xl bg-[#ff6b47] py-3">Create account →</button>
      </form>

      <p className="mt-4 text-center text-xs">
        Already have an account? <Link href="/login" className="font-bold underline">Sign in</Link>
      </p>
    </AuthShell>
  );
}
