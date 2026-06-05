import React from 'react';
import { useForm } from "react-hook-form";
import { Button } from "../components/ui/Button";
import { Mail, Phone, MapPin } from "lucide-react";

export const Contact = () => {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm();
  const onSubmit = (data) => {
    alert("Message sent! (Demo)");
    console.log(data);
  };
  return (
    <div className="pt-32 pb-20 max-w-7xl mx-auto px-6">
      <h1 className="text-4xl md:text-5xl font-bold text-center mb-12">Get in Touch</h1>
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <input {...register("name")} placeholder="Your name" className="w-full p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[rgb(var(--color-primary))]" required />
            <input {...register("email")} type="email" placeholder="Email address" className="w-full p-3 border rounded-xl" required />
            <textarea {...register("message")} rows="5" placeholder="Tell us about your land needs..." className="w-full p-3 border rounded-xl"></textarea>
            <Button variant="primary" type="submit" disabled={isSubmitting} className="w-full">{isSubmitting ? "Sending..." : "Send Message"}</Button>
          </form>
        </div>
        <div className="space-y-8">
          <div className="flex items-start gap-4"><MapPin className="w-6 h-6 text-[rgb(var(--color-primary))]" /><div><h3 className="font-bold">Visit Us</h3><p>Lagos, Nigeria</p></div></div>
          <div className="flex items-start gap-4"><Phone className="w-6 h-6 text-[rgb(var(--color-primary))]" /><div><h3 className="font-bold">Call Us</h3><p>+234 7014604466</p></div></div>
          <div className="flex items-start gap-4"><Mail className="w-6 h-6 text-[rgb(var(--color-primary))]" /><div><h3 className="font-bold">Email</h3><p>abeetechno@gmail.com</p></div></div>
        </div>
      </div>
    </div>
  );
};