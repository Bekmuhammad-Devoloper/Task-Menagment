import mongoose from "mongoose";

const testCaseInsensitive = async () => {
  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/task-management");
    console.log("Connected to MongoDB\n");

    const tests = [
      "Jane Doe",
      "jane doe",
      "JANE DOE",
      "jAnE dOe",
      "John Doe",
      "john doe",
    ];

    for (const name of tests) {
      const user = await mongoose.connection.collection("users").findOne({
        fullName: { $regex: new RegExp(`^${name}$`, "i") },
      });
      console.log(
        `Search: "${name}" -> ${user ? `Found: ${user.fullName}` : "NOT FOUND"}`
      );
    }

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

testCaseInsensitive();
