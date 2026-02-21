export const handleValidationErrors = (
  err: any,
  setErrors: (errors: Record<string, string>) => void
) => {
  const backendErrors = err?.data;

  if (!Array.isArray(backendErrors)) return;

  const formattedErrors: Record<string, string> = {};

  backendErrors.forEach((e: any) => {
    const fieldName = e.loc?.[e.loc.length - 1];
    if (fieldName) {
      formattedErrors[fieldName] = e.msg;
    }
  });

  setErrors(formattedErrors);
};