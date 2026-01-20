export const getPasswordChecks = (password: string) => {
  const lengthOk = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);

  return {
    lengthOk,
    hasUppercase,
    hasNumber,
    hasSpecial,
  };
};

