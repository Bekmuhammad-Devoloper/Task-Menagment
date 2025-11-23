class ResData {
  constructor(statusCode, message, data = null) {
    this.statusCode = statusCode;
    this.message = message;
    this.data = data;
    this.createdAt = new Date().toLocaleString(); // 15/6/2024, 10:30:15 AM
  }
}

export { ResData };
