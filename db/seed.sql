INSERT INTO users (email, name, password, role) VALUES
  ('amina@example.com', 'Amina', 'password1', 'member'),
  ('ben@example.com', 'Ben', 'password2', 'member'),
  ('admin@example.com', 'Admin', 'admin123', 'admin');

INSERT INTO notes (owner_id, title, body, is_private) VALUES
  (1, 'Study plan', 'Revise chapters 7 to 11.', true),
  (1, 'Welcome', 'Hello from <b>Amina</b>.', false),
  (2, 'Shopping', 'Milk, eggs, bread.', true),
  (2, 'Public tips', 'Commit small and often.', false);
