# Деплой backend на Render

## 1. Підготувати GitHub

У корені репозиторію мають лежати:

```text
package.json
app.js
server.js
src/
prisma/
requests.http
.env.example
README.md
```

Файл `.env` не комітити.

## 2. Створити PostgreSQL

Можна використати Render PostgreSQL, Neon або Supabase.
Після створення бази скопіювати connection string у змінну `DATABASE_URL`.

## 3. Створити Web Service

На Render:

- New → Web Service
- Repository → вибрати репозиторій
- Runtime → Node
- Build Command:

```bash
npm install && npm run prisma:generate && npm run prisma:deploy
```

- Start Command:

```bash
npm start
```

## 4. Додати Environment Variables

```env
PORT=3000
DATABASE_URL=postgresql://...
JWT_SECRET=your_jwt_secret
ALLOWED_ORIGINS=http://localhost:5173,https://your-frontend-domain.com
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## 5. Перевірити

Після деплою Swagger має відкриватися за адресою:

```text
https://your-render-service.onrender.com/api-docs
```
