# Що виправлено після коментаря викладача

Коментар: «Треба додати prisma або sequlize. Також postgreSQL».

У цій версії:

- додано `prisma/schema.prisma`;
- Prisma datasource використовує `provider = "postgresql"`;
- `.env.example` містить PostgreSQL `DATABASE_URL`;
- додано міграцію `prisma/migrations/20260709000000_initial/migration.sql` для PostgreSQL;
- модель `Announcement` має `imageUrl String?`;
- у `package.json` є Prisma scripts:
  - `prisma:generate`;
  - `prisma:migrate`;
  - `prisma:deploy`;
  - `prisma:studio`.

## Як перезалити в GitHub

У репозиторій треба завантажити вміст цієї папки, а не саму папку.

Правильний корінь репозиторію:

```text
package.json
app.js
server.js
src/
prisma/
uploads/
requests.http
README.md
.env.example
.gitignore
```

## Коментар для викладача

```text
Добрий день. Виправила ДЗ після коментаря.
Додано Prisma з PostgreSQL, schema.prisma, migration.sql, DATABASE_URL для PostgreSQL у .env.example, модель Announcement з опціональним imageUrl, а також Prisma scripts у package.json.

Репозиторій:
https://github.com/neoniia/dz5nodejs
```
