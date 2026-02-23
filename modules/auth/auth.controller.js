const authService = require("./auth.service");

exports.login = async (req, res) => {
  const { email, password } = req.body;

  // Mock user (replace with DB)
  const user = { id: "123", password: "$2b$10$hash" };

  const tokens = await authService.login(user);
  res.json(tokens);
};

exports.refresh = async (req, res) => {
  const { userId, refreshToken } = req.body;
  const accessToken = await authService.refreshToken(userId, refreshToken);
  res.json({ accessToken });
};
