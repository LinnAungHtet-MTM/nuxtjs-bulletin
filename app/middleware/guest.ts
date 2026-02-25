import type { RefreshTokenResponse } from "~/types/authType";

export default defineNuxtRouteMiddleware(async () => {
  const { $api, $setAccessToken, $getAccessToken } = useNuxtApp();
  const loginUser = useState<any>("login_user", () => null);

  // already have access token
  if ($getAccessToken()) {
    if (!loginUser.value) {
      try {
        loginUser.value = await $api("/api/login_user");
      } catch {
        return;
      }
    }
    return navigateTo("/posts");
  }

  try {
    const res = await $api<RefreshTokenResponse>("/auth/refresh", {
      method: "POST",
    });

    $setAccessToken(res.access_token);
    loginUser.value = await $api("/api/login_user");
    return navigateTo("/posts");
  } catch {
    // guest → allow login page
    return;
  }
});
