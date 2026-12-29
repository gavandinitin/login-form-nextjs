type ShowMessageFn = (text: string, color: string) => void;

export function checkEmail(email: string, showMessage: ShowMessageFn): boolean {
  if (!email.includes('@')) {
    showMessage('Please enter a valid email address.', 'red');
    return false;
  }
  return true;
}

export function checkMinLength(
  password: string,
  showMessage: ShowMessageFn,
  minLength: number = 8
): boolean {
  if (password.length < minLength) {
    showMessage(`Password must be at least ${minLength} characters long.`, 'red');
    return false;
  }
  return true;
}

export function checkCapitalLetter(password: string, showMessage: ShowMessageFn): boolean {
  if (!/[A-Z]/.test(password)) {
    showMessage('Password must contain at least one capital letter.', 'red');
    return false;
  }
  return true;
}

export function checkNumber(password: string, showMessage: ShowMessageFn): boolean {
  if (!/[0-9]/.test(password)) {
    showMessage('Password must contain at least one number.', 'red');
    return false;
  }
  return true;
}

export function checkSpecialChar(password: string, showMessage: ShowMessageFn): boolean {
  if (!/[^A-Za-z0-9]/.test(password)) {
    showMessage('Password must contain at least one special character.', 'red');
    return false;
  }
  return true;
}

export function checkContinuousNum(password: string, showMessage: ShowMessageFn): boolean {
  const numbers = '0123456789';
  const reverseNumbers = '9876543210';

  for (let i = 0; i < password.length - 2; i++) {
    const chunk = password.slice(i, i + 3);
    if (numbers.includes(chunk) || reverseNumbers.includes(chunk)) {
      showMessage('Password must not contain 3 continuous numbers (e.g., 123, 321).', 'red');
      return false;
    }
  }
  return true;
}

export function checkContinuousLetters(password: string, showMessage: ShowMessageFn): boolean {
  const alphabet = 'abcdefghijklmnopqrstuvwxyz';
  const reverseAlphabet = 'zyxwvutsrqponmlkjihgfedcba';
  const lower = password.toLowerCase();

  for (let i = 0; i < lower.length - 2; i++) {
    const chunk = lower.slice(i, i + 3);
    if (alphabet.includes(chunk) || reverseAlphabet.includes(chunk)) {
      showMessage('Password must not contain 3 continuous letters (e.g., abc, cba).', 'red');
      return false;
    }
  }
  return true;
}