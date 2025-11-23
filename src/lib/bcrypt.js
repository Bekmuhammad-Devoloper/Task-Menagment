import bcrypt from "bcrypt";

class Bcrypt {
  constructor(salt) {
    this.salt = salt;
  }
  async hash(password) {
    return await bcrypt.hash(password, this.salt);
  }
  async compare(password, hashedPassword) {
    return await bcrypt.compare(password, hashedPassword);
  }
}

const bcryptInstance = new Bcrypt(10);

export { bcryptInstance };
