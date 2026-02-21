export const useTogglePassword = () => {
    const showPassword = ref(false);

    const togglePassword = () => showPassword.value = !showPassword.value;

    return {
        showPassword,
        togglePassword,
    };
};


export const useToggleConfirmPassword = () => {
    const showConfirmPassword = ref(false);

    const toggleConfirmPassword = () => showConfirmPassword.value = !showConfirmPassword.value;

    return {
        showConfirmPassword,
        toggleConfirmPassword
    }
}
