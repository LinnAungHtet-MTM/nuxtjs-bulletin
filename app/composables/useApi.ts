import { toTypedSchema } from "@vee-validate/zod";
import dayjs from "dayjs";
import { useForm } from "vee-validate";
import { useToast } from "vue-toastification";
import {
  resetPasswordSchema,
  type ResetPasswordForm,
} from "~/schemas/authSchema";
import {
  createPostSchema,
  PostCsvImportSchema,
  updatePostSchema,
  type CreatePostForm,
  type PostCsvImportForm,
  type UpdatePostForm,
} from "~/schemas/postSchema";
import {
  createUserSchema,
  updateUserSchema,
  type CreateUserForm,
  type UpdateUserForm,
} from "~/schemas/userSchema";
import type {
  ApiResponse,
  CreatePostResponse,
  CreateUserResponse,
  PostCSVResponse,
  PostResponse,
  UserResponse,
} from "~/types/authType";

// Create User Form
export const useCreateUserForm = () => {
  const { handleSubmit, defineField, errors, resetForm } =
    useForm<CreateUserForm>({
      validationSchema: toTypedSchema(createUserSchema),
      initialValues: {
        name: "",
        email: "",
        password: "",
        confirm_password: "",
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
    confirm_password: defineField("confirm_password"),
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
      formData.append("confirm_password", data.confirm_password);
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
    } catch (err) {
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
    resetForm,
  };
};

// Update User Form
export const useUpdateUserForm = (
  userId: Ref<number | undefined> | ComputedRef<number | undefined>,
  type: string,
) => {
  const imagePreview = ref<string | null>(null);
  const fileName = ref<string>("");
  const originalUserData = ref<UpdateUserForm | null>(null);
  const originalProfilePath = ref<string | null>(null);
  const { $api } = useNuxtApp();
  const loginUser = useState<any>("login_user");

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
    let res;
    if (type === "userEdit") {
      res = await $api<UserResponse>(`/api/users/${id}`);
    } else if (type === "profile") {
      res = await $api<UserResponse>(`/api/login_user`);
    }

    if (!res) return;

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
      if (type === "profile") loginUser.value.data = res.data;
      toast.success(res.message);
      navigateTo("/users");
    } catch (err) {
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

// Create Post Form
export const useCreatePostForm = () => {
  const { handleSubmit, defineField, errors, resetForm } =
    useForm<CreatePostForm>({
      validationSchema: toTypedSchema(createPostSchema),
      initialValues: {
        title: "",
        description: "",
      },
    });

  const fields = {
    title: defineField("title"),
    description: defineField("description"),
  };

  const toast = useToast();
  const isLoading = ref(false);
  const { $api } = useNuxtApp();

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);

      const res = await $api<CreatePostResponse>("/api/posts/create", {
        method: "POST",
        body: formData,
      });
      toast.success(res.message);
      navigateTo("/posts");
    } catch (err) {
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
    resetForm,
  };
};

// Edit Post Form
export const useEditPostForm = (postId: Ref<number | undefined>) => {
  const originalPostData = ref<UpdatePostForm | null>(null);
  const { handleSubmit, defineField, errors, resetForm, setValues } =
    useForm<UpdatePostForm>({
      validationSchema: toTypedSchema(updatePostSchema),
      initialValues: {
        title: "",
        description: "",
        status: false,
      },
    });

  const fetchPostDetail = async (id: number) => {
    const res = await $api<PostResponse>(`/api/posts/${id}`);
    const formattedData = {
      title: res.data.title ?? "",
      description: res.data.description ?? "",
      status: !!res.data.status,
    };
    originalPostData.value = formattedData;
    setValues(formattedData);
  };

  const fields = {
    title: defineField("title"),
    description: defineField("description"),
    status: defineField("status"),
  };

  const toast = useToast();
  const isLoading = ref(false);
  const { $api } = useNuxtApp();

  const handleReset = () => {
    if (!originalPostData.value) return;

    resetForm({
      values: originalPostData.value,
    });
  };

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const formData = new FormData();
      formData.append("title", data.title);
      formData.append("description", data.description);
      formData.append("status", data.status ? "1" : "0");

      const res = await $api<any>(`/api/posts/${postId.value}`, {
        method: "PUT",
        body: formData,
      });
      toast.success(res.message);
      navigateTo("/posts");
    } catch (err) {
      handleValidationErrors(err, setErrors);
    } finally {
      isLoading.value = false;
    }
  });

  watch(
    postId,
    (id) => {
      if (id) {
        fetchPostDetail(id);
      }
    },
    { immediate: true },
  );

  return {
    fields,
    errors,
    onSubmit,
    isLoading,
    handleReset,
  };
};

// Post Upload CSV
export const useUploadPostCsv = () => {
  const { handleSubmit, defineField, errors, resetForm } =
    useForm<PostCsvImportForm>({
      validationSchema: toTypedSchema(PostCsvImportSchema),
      initialValues: {
        file: [] as File[],
      },
    });

  const fields = {
    file: defineField("file"),
  };

  const toast = useToast();
  const isLoading = ref(false);
  const { $api } = useNuxtApp();

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      if (!data.file || !data.file.length) return;
      const formData = new FormData();
      formData.append("file", data.file[0]);

      const res = await $api<PostCSVResponse>("/api/posts/import", {
        method: "POST",
        body: formData,
      });
      toast.success(res.message);
      navigateTo("/posts");
    } catch (err) {
      handleValidationErrors(err, setErrors);
    } finally {
      isLoading.value = false;
    }
  });

  return {
    fields,
    errors,
    onSubmit,
    resetForm,
    isLoading,
  };
};

// Change Password
export const useChangePasswordForm = (userId: Ref<number | undefined>) => {
  const { handleSubmit, defineField, errors, resetForm } =
    useForm<ResetPasswordForm>({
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
  const { $api } = useNuxtApp();
  const isLoading = ref(false);

  const onSubmit = handleSubmit(async (data, { setErrors }) => {
    try {
      isLoading.value = true;
      const res = await $api<ApiResponse>(
        `api/users/${userId.value}/change_password`,
        {
          method: "PUT",
          body: {
            password: data.password,
            confirm_password: data.confirm_password,
          },
        },
      );
      toast.success(res.message);
      navigateTo("/users");
    } catch (err) {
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
    resetForm,
  };
};
