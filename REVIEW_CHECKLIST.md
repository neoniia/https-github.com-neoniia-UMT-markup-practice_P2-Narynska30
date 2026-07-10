# Code review checklist

- [x] `helmet` підключений в `app.js` до всіх маршрутів.
- [x] `cors` читає allowed origins зі змінної `ALLOWED_ORIGINS`.
- [x] Auth routes мають rate limit 10 запитів / 15 хвилин.
- [x] При перевищенні ліміту повертається 429.
- [x] `pino` ініціалізований один раз у `src/logger.js`.
- [x] `pino-http` логує кожен HTTP-запит.
- [x] Контролери логують register, login, create announcement, upload photo.
- [x] `multer` тимчасово зберігає файли в `uploads/`.
- [x] Фото завантажується в Cloudinary.
- [x] Локальний файл видаляється після upload.
- [x] Prisma використовує PostgreSQL.
- [x] `Announcement.imageUrl` опціональний.
- [x] Swagger доступний на `/api-docs`.
- [x] `requests.http` має rate limiting test і upload photo test.
- [x] `.env` не потрапляє в GitHub.
