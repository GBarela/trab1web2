import fs from 'fs';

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

export function logMiddleware(req, res, next) {
  const start = Date.now();
  const { method, ip, originalUrl, body, query } = req;
  const payload = maskPasswords({ ...body, ...query });

  res.on('finish', () => {
    const duration = Date.now() - start;
    const log = {
      time: new Date().toISOString(),
      ip,
      method,
      url: originalUrl,
      payload,
      status: res.statusCode,
      durationMs: duration
    };
    const logStr = JSON.stringify(log) + '\n';
    fs.appendFile('logs.txt', logStr, err => {
      if (err) console.error('Erro ao salvar log:', err);
    });
    
    console.log(log);
  });
  next();
}
