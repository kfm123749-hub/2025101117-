const mysql = require('mysql2/promise');

const host = process.env.DB_HOST || '127.0.0.1';

module.exports = mysql.createPool({
  host,
  port: Number(process.env.DB_PORT || 3307),
  user: process.env.DB_USER || 'signup_app',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'signup_practice',
  // 실습용 MySQL의 인증 키는 Codespace 내부의 루프백 주소에서만 요청합니다.
  allowPublicKeyRetrieval: host === '127.0.0.1',
});
