import { toTypedSchema } from "@vee-validate/zod";
import dayjs from "dayjs";
import { useForm } from "vee-validate";
import { useToast } from "vue-toastification";
import {
  createUserSchema,
  updateUserSchema,
  type CreateUserForm,
  type UpdateUserForm,
} from "~/schemas/userSchema";
import type { CreateUserResponse, UserResponse } from "~/types/authType";

// Create User Form
export const useCreateUserForm = () => {
  const { handleSubmit, defineField, errors } = useForm<CreateUserForm>({
    validationSchema: toTypedSchema(createUserSchema),
    initialValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      role: "",
      phone: "",
      dob: "",
      address: "",
      profile: undefined,
    },
  });

  const fields = {
    name: defineField("name"),
    email: defineField("email"),
    password: defineField("password"),
    confirmPassword: defineField("confirmPassword"),
    role: defineField("role"),
    phone: defineField("phone"),
    dob: defineField("dob"),
    address: defineField("address"),
    profile: defineField("profile"),
  };

  const toast = useToast();
  const isLoading = ref(false);
  const { $api } = useNuxtApp();

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("password", data.password);
      formData.append("confirm_password", data.confirmPassword);
      formData.append("role", data.role);
      if (data.phone) {
        formData.append("phone", data.phone);
      }
      if (data.dob) {
        formData.append("dob", dayjs(data.dob).format("YYYY-MM-DD"));
      }
      if (data.address) {
        formData.append("address", data.address);
      }
      if (data.profile instanceof File) {
        formData.append("profile", data.profile);
      }

      const res = await $api<CreateUserResponse>("/api/users/create", {
        method: "POST",
        body: formData,
      });
      toast.success(res.message);
      navigateTo("/users");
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

// Update User Form
export const useUpdateUserForm = (
  userId: Ref<number | undefined> | ComputedRef<number | undefined>,
) => {
  const imagePreview = ref<string | null>(null);
  const fileName = ref<string>("");
  const originalUserData = ref<UpdateUserForm | null>(null);
  const originalProfilePath = ref<string | null>(null);
  const { $api } = useNuxtApp();

  const { handleSubmit, defineField, errors, setValues, resetForm } =
    useForm<UpdateUserForm>({
      validationSchema: toTypedSchema(updateUserSchema),
      initialValues: {
        name: "",
        email: "",
        role: "",
        phone: "",
        dob: "",
        address: "",
        profile: undefined,
      },
    });

  const fetchUserDetail = async (id: number) => {
    const res = await $api<UserResponse>(`/api/users/${id}`);

    const formattedData = {
      name: res.data.name ?? "",
      email: res.data.email ?? "",
      role: res.data.role ? "1" : "0",
      phone: res.data.phone ?? "",
      dob: res.data.dob ? dayjs(res.data.dob).format("YYYY-MM-DD") : "",
      address: res.data.address ?? "",
      profile: undefined,
    };

    originalUserData.value = formattedData;
    setValues(formattedData);

    if (res.data.profile_path) {
      originalProfilePath.value = res.data.profile_path;

      imagePreview.value = res.data.profile_path;
      fileName.value = res.data.profile_path.split("/").pop() ?? "";
    }
  };

  const [profileValue] = defineField("profile");

  const processFile = (file: File) => {
    fileName.value = file.name;
    imagePreview.value = URL.createObjectURL(file);
    profileValue.value = file;
  };

  const removeFile = () => {
    imagePreview.value = null;
    fileName.value = "";
    profileValue.value = undefined;
  };

  const handleReset = () => {
    if (!originalUserData.value) return;

    resetForm({
      values: originalUserData.value,
    });

    // profile preview reset
    imagePreview.value = originalProfilePath.value;
    fileName.value = originalProfilePath.value
      ? (originalProfilePath.value.split("/").pop() ?? "")
      : "";
    profileValue.value = undefined;
  };

  const fields = {
    name: defineField("name"),
    email: defineField("email"),
    role: defineField("role"),
    phone: defineField("phone"),
    dob: defineField("dob"),
    address: defineField("address"),
    profile: defineField("profile"),
  };

  const toast = useToast();
  const isLoading = ref(false);

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const formData = new FormData();
      formData.append("name", data.name);
      formData.append("email", data.email);
      formData.append("role", data.role);
      if (data.phone) {
        formData.append("phone", data.phone);
      }
      if (data.dob) {
        formData.append("dob", dayjs(data.dob).format("YYYY-MM-DD"));
      }
      if (data.address) {
        formData.append("address", data.address);
      }
      if (data.profile instanceof File) {
        formData.append("profile", data.profile);
      }

      const res = await $api<any>(`/api/users/${userId.value}`, {
        method: "PUT",
        body: formData,
      });
      toast.success(res.message);
      navigateTo("/users");
    } catch (err: any) {
      handleValidationErrors(err, setErrors);
    } finally {
      isLoading.value = false;
    }
  });

  watch(
    userId,
    async (newId) => {
      if (!newId) return;

      await fetchUserDetail(newId);
    },
    { immediate: true },
  );

  return {
    fields,
    errors,
    onSubmit,
    isLoading,
    imagePreview,
    fileName,
    processFile,
    removeFile,
    handleReset,
  };
};
