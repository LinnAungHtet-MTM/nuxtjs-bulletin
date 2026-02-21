export default defineNuxtRouteMiddleware(async () => {
  const { $api, $setAccessToken, $getAccessToken } = useNuxtApp();

  if (!$getAccessToken()) {
    try {
      const res: any = await $api("/auth/refresh", {
        method: "POST",
      });

      $setAccessToken(res.access_token);
    } catch {
      return navigateTo("/");
    }
  }
});
