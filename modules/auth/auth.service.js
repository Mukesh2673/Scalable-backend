const bcrypt = require("bcrypt");
const redis = require("../../config/redis");
const { signAccessToken, signRefreshToken } = require("../../utils/jwt");

exports.login = async (user) => {
  const accessToken = signAccessToken({ id: user.id });
  const refreshToken = signRefreshToken({ id: user.id });

  await redis.set(user.id, refreshToken, {
    EX: 7 * 24 * 60 * 60
  });

  return { accessToken, refreshToken };
};

exports.refreshToken = async (userId, token) => {
  const storedToken = await redis.get(userId);
  if (storedToken !== token) throw new Error("Invalid refresh token");

  return signAccessToken({ id: userId });
};
