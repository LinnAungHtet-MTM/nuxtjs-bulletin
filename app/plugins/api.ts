import type { RefreshTokenResponse } from "~/types/authType";

export default defineNuxtPlugin(() => {
  const config = useRuntimeConfig();

  const tokenCookie = useCookie<string | null>("access_token");

  const accessToken = useState<string | null>(
    "access_token",
    () => tokenCookie.value,
  );

  const getCookie = (name: string) => {
    if (!import.meta.client) return null;

    return (
      document.cookie
        .split("; ")
        .find((row) => row.startsWith(name + "="))
        ?.split("=")[1] ?? null
    );
  };

  const api = $fetch.create({
    baseURL: config.public.apiBase,
    credentials: "include",

    async onRequest({ options }) {
      options.headers = new Headers(options.headers);

      if (accessToken.value) {
        options.headers.set("Authorization", `Bearer ${accessToken.value}`);
      }

      const csrfToken =
        getCookie("csrf_access_token") || getCookie("csrf_refresh_token");

      if (csrfToken) {
        options.headers.set("X-CSRF-TOKEN", csrfToken);
      }
    },

    async onResponseError({ response, request, options }) {
      if (response.status === 401) {
        try {
          const refreshRes = await $fetch<RefreshTokenResponse>(
            "/auth/refresh",
            {
              baseURL: config.public.apiBase,
              method: "POST",
              credentials: "include",
              headers: {
                "X-CSRF-TOKEN": getCookie("csrf_refresh_token") || "",
              },
            },
          );

          accessToken.value = refreshRes.access_token;
          tokenCookie.value = refreshRes.access_token;

          return api(request, options);
        } catch {
          accessToken.value = null;
          tokenCookie.value = null;
          throw response;
        }
      }
    },
  });

  return {
    provide: {
      api,
      setAccessToken: (token: string | null) => {
        accessToken.value = token;
        tokenCookie.value = token;
      },
      getAccessToken: () => accessToken.value,
    },
  };
});
