import jwt from "jsonwebtoken";
import config from "../config/config.js";

const createAccessToken = ({ userId, role }) => {
  const accessToken = jwt.sign(
    {
      userId,
      role,
    },
    config.ACCESS_TOKEN_SECRET,
    { expiresIn: "15min" },
  );

  return accessToken;
};

const createRefreshToken = ({ userId, role }) => {
  const refreshToken = jwt.sign(
    {
      userId,
      role,
    },
    config.REFRESH_TOKEN_SECRET,
    { expiresIn: "7Days" },
  );

  return refreshToken;
};

const readAccessToken = (accessToken) => {
  return jwt.verify(accessToken, config.ACCESS_TOKEN_SECRET)
}

const readRefreshToken = (refreshToken) => {
  return jwt.verify(refreshToken, config.REFRESH_TOKEN_SECRET);
};

export { createAccessToken, createRefreshToken, readAccessToken, readRefreshToken } ;