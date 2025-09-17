//pra testar o masqueamento das senhas

function maskPasswords(obj) {
  if (!obj || typeof obj !== 'object') return obj;
  const clone = { ...obj };
  for (const key in clone) {
    if (key.toLowerCase().includes('password')) {
      clone[key] = '***';
    } else if (typeof clone[key] === 'object') {
      clone[key] = maskPasswords(clone[key]);
    }
  }
  return clone;
}

const payload = {
  username: 'joao',
  password: '123456',
  confirmPassword: '123456',
  profile: {
    passwordHint: 'minha dica',
    nested: { adminPassword: 'admin123' }
  }
};

console.log(maskPasswords(payload));