


-- USERS
INSERT INTO users (name, email, password, role) VALUES
('Anish Employee', 'emp1@test.com', '$2b$10$U7vwL1izJqLM/CNqokq7M.j4zO0GBZIbxeNxqj2nYWbzJOs.RVXWa', 'employee'),
('Rahul Manager', 'manager@test.com', '$2b$10$U7vwL1izJqLM/CNqokq7M.j4zO0GBZIbxeNxqj2nYWbzJOs.RVXWa', 'manager');

-- LEAVE BALANCES
INSERT INTO leave_balances (user_id, vacation_days, sick_days, casual_days) VALUES
(1, 10, 5, 20),
(2, 0, 0, 0);
