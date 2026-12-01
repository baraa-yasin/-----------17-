// J-B06 Password Rules: collect all failed rules
function validatePassword(password) {
  const errors = [];
  if (typeof password !== 'string') return { valid: false, errors: ['Password must be text'] };
  if (password.length < 8) errors.push('At least 8 characters');
  if (!/[A-Z]/.test(password)) errors.push('At least one uppercase letter');
  if (!/[a-z]/.test(password)) errors.push('At least one lowercase letter');
  if (!/[0-9]/.test(password)) errors.push('At least one digit');
  if (!/[^A-Za-z0-9]/.test(password)) errors.push('At least one special character');
  if (/\s/.test(password)) errors.push('No spaces allowed');
  return { valid: errors.length === 0, errors };
}

['Abc123!x', 'abc', 'ABCDEFGH1!', 'Abcdefgh1', 'Abc 123!xyz', '', null].forEach(p =>
  console.log(JSON.stringify(p), '->', validatePassword(p)));
