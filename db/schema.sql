CREATE TABLE users (
  id       SERIAL PRIMARY KEY,
  email    TEXT NOT NULL,
  name     TEXT,
  password TEXT,
  role     TEXT
);

CREATE TABLE notes (
  id         SERIAL PRIMARY KEY,
  owner_id   INT,
  title      TEXT,
  body       TEXT,
  is_private BOOLEAN
);
