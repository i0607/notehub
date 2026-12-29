# Notes Hub

A small notes app: people log in, write notes (public or private) and read other people's public notes.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Demo accounts:

| Email | Password | Role |
|---|---|---|
| amina@example.com | password1 | member |
| ben@example.com | password2 | member |
| admin@example.com | admin123 | admin |

Data is kept in memory and resets when the server restarts. The SQL files in `db/` describe the database this app is meant to move to.
