export const isAuthenticated = (req, res, next) => {
  const userId = req.headers["user-id"];
  const role = req.headers["role"];

  if (!userId && role==="user") {
    return res.status(401).json({ message: "Unauthorized" });
  }

  req.user = {
    id: userId,
    role: role,
  };

  next();
};

export const isManager = (req, res, next) => {
  if (req.user.role !== "manager") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};
