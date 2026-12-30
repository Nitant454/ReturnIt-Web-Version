"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import AuthShell from "../components/AuthShell";
import Field from "../components/Field";
import { LoginForm } from "../schemas/auth";

const resolver = classValidatorResolver(LoginForm);

export default function LoginPage() {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginForm>({
    resolver,
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = () => alert("Login details are valid. Ready to send to backend.");

  return (
    <AuthShell>
      <p className="text-xs font-bold text-[#ff6b47]">WELCOME BACK</p>
      <h2 className="mt-2 text-3xl font-bold">Sign in to continue.</h2>
      <p className="mt-2 text-xs text-gray-500">Manage your reports, matches, claim and returns.</p>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-5">
        <Field label="Email address" type="email" placeholder="you@example.com" error={errors.email?.message} {...register("email")} />
        <Field label="Password" type="password" placeholder="Enter your password" error={errors.password?.message} {...register("password")} />
        <div className="flex justify-between gap-3 text-xs">
          <label className="flex gap-2"><input type="checkbox" {...register("remember")} /> Keep me signed in on this device</label>
          <Link href="/forgot-password" className="font-bold text-[#ff6b47]">FORGOT PASSWORD?</Link>
        </div>
        <button type="submit" className="w-full rounded-xl bg-[#ff6b47] py-3">Sign in →</button>
      </form>

      <p className="mt-4 text-center text-xs">
        New to ReturnIt? <Link href="/signup" className="font-bold underline">Create an account</Link>
      </p>
      <p className="mt-8 text-center text-xs text-gray-500">🔒 Your account and evidence are protected.</p>
    </AuthShell>
  );
}
