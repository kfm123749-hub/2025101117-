const express = require('express');
const { randomBytes, scrypt } = require('node:crypto');
const { promisify } = require('node:util');
const dbConn = require('../db/dbConnect');

const router = express.Router();
const hashPassword = promisify(scrypt);
const duplicateMessage = '이미 사용 중인 아이디입니다.';

function sendSignupResult(req, res, status, msg, name) {
  res.status(status).vary('Accept');
  if (req.accepts(['text', 'html']) === 'html') {
    return res.render('register_res', { error: status >= 400, msg, name });
  }
  return res.send(msg);
}

router.route('/').post(async (req, res) => {
  const { userid, passwd, name, email } = req.body ?? {};
  if ([userid, passwd, name, email].some((value) => typeof value !== 'string' || !value.trim())) {
    return sendSignupResult(req, res, 400, '필수값이 입력되지 않았습니다.');
  }

  const accountId = userid.trim();
  const displayName = name.trim();
  const address = email.trim();
  if ([...accountId].length > 64 || [...displayName].length > 100 || [...address].length > 254) {
    return sendSignupResult(req, res, 400, '아이디, 이름 또는 이메일이 너무 깁니다.');
  }

  try {
    // MySQL에서 같은 아이디가 있는지 조회합니다.
    const sql = 'SELECT userid FROM user WHERE userid = ?';
    const [rows] = await dbConn.execute(sql, [accountId]);
    if (rows.length > 0) {
      return sendSignupResult(req, res, 409, duplicateMessage);
    }

    // 비밀번호를 해시한 뒤 회원 정보를 저장합니다.
    const salt = randomBytes(16).toString('hex');
    const hash = await hashPassword(passwd, salt, 64);
    const passwordHash = 'scrypt:' + salt + ':' + hash.toString('hex');
    await dbConn.execute(
      'INSERT INTO user (userid, passwd, name, email) VALUES (?, ?, ?, ?)',
      [accountId, passwordHash, displayName, address],
    );
    return sendSignupResult(req, res, 201, '회원가입이 완료되었습니다.', displayName);
  } catch (error) {
    // 요청이 동시에 들어오면 기본 키로 중복 저장을 막습니다.
    if (error.code === 'ER_DUP_ENTRY') {
ㄴ

return sendSignupResult(req, res, 409, duplicateMessage);
    }
    console.error('회원가입 중 오류가 발생했습니다.', error.code || error.name);
    return sendSignupResult(req, res, 500, '회원가입 처리 중 오류가 발생했습니다.');
  }
});

module.exports = router;
