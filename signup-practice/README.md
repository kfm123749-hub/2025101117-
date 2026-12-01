# Express와 MySQL 회원가입 실습

`POST /signup`은 `userid`, `passwd`, `name`, `email`을 검사하고 MySQL의 `user` 테이블에서 아이디를 조회합니다. 회원 정보는 비밀번호를 해시한 후 저장합니다.

## Codespaces에서 실행

1. 저장소 루트에서 `cd signup-practice`를 실행합니다.
2. `cp .env.example .env`를 실행하고 `.env`의 `DB_PASSWORD`를 실습용 비밀번호로 채웁니다.
3. `npm ci`와 `docker compose up -d --wait`를 실행합니다. MySQL을 처음 시작할 때 `db/schema.sql`이 적용됩니다.
4. `npm start`로 API를 실행합니다.

다른 터미널에서 아래 요청을 실행합니다. 처음에는 `201`, 같은 아이디로 다시 요청하면 `409`, 필수값이 빠지면 `400`이 반환됩니다.

```bash
curl -i http://127.0.0.1:3000/signup \
  -H 'Content-Type: application/json' \
  -d '{"userid":"student1","passwd":"practice-only","name":"실습생","email":"student1@example.com"}'
```

API를 멈추려면 `Ctrl+C`를 누르고, MySQL을 멈추려면 `docker compose down`을 실행합니다.
