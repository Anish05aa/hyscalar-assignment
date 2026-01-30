CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('employee', 'manager') NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE leave_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  employee_id INT NOT NULL,
  leave_type ENUM('vacation', 'sick', 'casual') NOT NULL,
  start_date DATE NOT NULL,
  end_date DATE NOT NULL,
  reason TEXT,
  status ENUM('pending', 'approved', 'rejected') DEFAULT 'pending',
  manager_comment TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

  FOREIGN KEY (employee_id) REFERENCES users(id)
);

CREATE TABLE leave_balances (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  vacation_days INT DEFAULT 0,
  sick_days INT DEFAULT 0,
  casual_days INT DEFAULT 0,

  FOREIGN KEY (user_id) REFERENCES users(id)
);

ALTER TABLE leave_balances
ADD CONSTRAINT chk_vacation CHECK (vacation_days >= 0),
ADD CONSTRAINT chk_sick CHECK (sick_days >= 0),
ADD CONSTRAINT chk_casual CHECK (casual_days >= 0);

