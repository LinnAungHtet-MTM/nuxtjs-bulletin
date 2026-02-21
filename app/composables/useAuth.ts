import { toTypedSchema } from "@vee-validate/zod";
import { useForm } from "vee-validate";
import {
  forgotPasswordSchema,
  loginSchema,
  resetPasswordSchema,
  type ForgotPasswordForm,
  type LoginForm,
  type ResetPasswordForm,
} from "~/schemas/authSchema";
import { useToast } from "vue-toastification";
import type { ApiResponse, LoginResponse } from "~/types/authType";

// login Form
export const useLoginForm = () => {
  const { handleSubmit, defineField, errors } = useForm<LoginForm>({
    validationSchema: toTypedSchema(loginSchema),
    initialValues: {
      email: "",
      password: "",
      remember: false,
    },
  });

  const fields = {
    email: defineField("email"),
    password: defineField("password"),
    remember: defineField("remember"),
  };

  const toast = useToast();
  const isLoading = ref(false);
  const { $api, $setAccessToken } = useNuxtApp();

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const res = await $api<LoginResponse>("/auth/login", {
        method: "POST",
        body: data,
      });
      $setAccessToken(res.data.access_token);
      toast.success(res.message);
      navigateTo("/posts");
    } catch (err: any) {
      handleValidationErrors(err, setErrors);
    } finally {
      isLoading.value = false;
    }
  });

  return {
    fields,
    errors,
    onSubmit,
    isLoading,
  };
};

// ForgotPassword Form
export const useForgotPasswordForm = () => {
  const { handleSubmit, defineField, errors } = useForm<ForgotPasswordForm>({
    validationSchema: toTypedSchema(forgotPasswordSchema),
    initialValues: {
      email: "",
    },
  });

  const fields = {
    email: defineField("email"),
  };

  const toast = useToast();
  const isLoading = ref(false);

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const response = await $fetch<ApiResponse>(
        "http://localhost:5000/auth/forgot-password",
        {
          method: "POST",
          body: {
            email: data.email,
          },
        },
      );
      toast.success(response.message);
    } catch (err: any) {
      handleValidationErrors(err, setErrors);
    } finally {
      isLoading.value = false;
    }
  });

  return {
    fields,
    errors,
    onSubmit,
    isLoading,
  };
};

// ResetPassword Form
export const useResetPasswordForm = () => {
  const { handleSubmit, defineField, errors } = useForm<ResetPasswordForm>({
    validationSchema: toTypedSchema(resetPasswordSchema),
    initialValues: {
      password: "",
      confirm_password: "",
    },
  });

  const fields = {
    password: defineField("password"),
    confirm_password: defineField("confirm_password"),
  };

  const toast = useToast();
  const isLoading = ref(false);
  const route = useRoute();
  const token = route.query.token;

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const response = await $fetch<ApiResponse>(
        "http://localhost:5000/auth/reset-password",
        {
          method: "POST",
          body: {
            token,
            password: data.password,
            confirm_password: data.confirm_password,
          },
        },
      );
      toast.success(response.message);
      navigateTo("/");
    } catch (err: any) {
      handleValidationErrors(err, setErrors);
    } finally {
      isLoading.value = false;
    }
  });

  return {
    fields,
    errors,
    onSubmit,
    isLoading,
  };
};
