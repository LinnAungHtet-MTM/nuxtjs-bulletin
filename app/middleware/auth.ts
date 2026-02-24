import { roles } from "~/constants/constant";
import type { RefreshTokenResponse } from "~/types/authType";

export default defineNuxtRouteMiddleware(async (to) => {
  const { $api, $setAccessToken, $getAccessToken } = useNuxtApp();
  const loginUser = useState<any>("login_user", () => null);

  // Access Token Check
  if (!$getAccessToken()) {
    try {
      const res = await $api<RefreshTokenResponse>("/auth/refresh", {
        method: "POST",
      });

      $setAccessToken(res.access_token);
    } catch {
      return navigateTo("/");
    }
  }

  // Fetch Login User (if not loaded)
  if (!loginUser.value) {
    try {
      loginUser.value = await $api("/api/login_user");
    } catch {
      return navigateTo("/");
    }
  }

  // Role Based Check
  if (to.meta.roles) {
    const allowedRoles = to.meta.roles as number[];

    if (loginUser.value.data.role == roles.admin) return;

    if (!allowedRoles.includes(loginUser.value.data.role)) {
      return navigateTo("/posts");
    }
  }
});
