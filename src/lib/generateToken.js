import jwt from "jsonwebtoken";
import { config } from "../common/config/index.js";

class JWT {
  constructor(accessSecret, refreshSecret, accessTime, refreshTime) {
    this.accessSecret = accessSecret;
    this.refreshSecret = refreshSecret;
    this.accessTime = accessTime; // in seconds
    this.refreshTime = refreshTime; // in seconds
  }

  generateAccessToken(data) {
    return jwt.sign({ data }, this.accessSecret, {
      expiresIn: this.accessTime,
    });
  }

  generateRefreshToken(data) {
    return jwt.sign({ data }, this.refreshSecret, {
      expiresIn: this.refreshTime,
    });
  }

  verifyAccessToken(token) {
    const decoded = jwt.verify(token, this.accessSecret);
    return decoded.data;
  }

  verifyRefreshToken(token) {
    const decoded = jwt.verify(token, this.refreshSecret);
    return decoded.data;
  }
}

const jwtInstance = new JWT(
  config.JWT_ACCESS_SECRET,
  config.JWT_REFRESH_SECRET,
  config.ACCESS_TOKEN_TIME,
  config.REFRESH_TOKEN_TIME
);

export { jwtInstance };
