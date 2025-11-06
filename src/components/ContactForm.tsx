import { useForm } from "react-hook-form";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

export const ContactForm = () => {
  const { t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<ContactFormData>({ mode: "onChange" });

  const onSubmit = (data: ContactFormData) => {
    // Mock submission
    console.log("Form data:", data);
    toast.success(t("contact.form_success"));
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <Label htmlFor="name">{t("contact.form_name")} *</Label>
        <Input
          id="name"
          {...register("name", { required: true, maxLength: 100 })}
          className="mt-2"
          placeholder={t("contact.form_name")}
        />
        {errors.name && (
          <span className="text-sm text-destructive">This field is required</span>
        )}
      </div>

      <div>
        <Label htmlFor="email">{t("contact.form_email")} *</Label>
        <Input
          id="email"
          type="email"
          {...register("email", {
            required: true,
            pattern: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
          })}
          className="mt-2"
          placeholder={t("contact.form_email")}
        />
        {errors.email && (
          <span className="text-sm text-destructive">Valid email required</span>
        )}
      </div>

      <div>
        <Label htmlFor="phone">{t("contact.form_phone")} *</Label>
        <Input
          id="phone"
          type="tel"
          {...register("phone", { required: true })}
          className="mt-2"
          placeholder={t("contact.form_phone")}
        />
        {errors.phone && (
          <span className="text-sm text-destructive">This field is required</span>
        )}
      </div>

      <div>
        <Label htmlFor="message">{t("contact.form_message")} *</Label>
        <Textarea
          id="message"
          {...register("message", { required: true, maxLength: 1000 })}
          className="mt-2 min-h-32"
          placeholder={t("contact.form_message")}
        />
        {errors.message && (
          <span className="text-sm text-destructive">This field is required</span>
        )}
      </div>

      <Button
        type="submit"
        disabled={!isValid}
        className="w-full bg-primary hover:bg-primary/90"
        size="lg"
      >
        {t("contact.form_submit")}
      </Button>
    </form>
  );
};
