import mongoose from "mongoose";
import bcrypt from "bcryptjs";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    username: { type: String, required: true, unique: true, trim: true, lowercase: true },
    email: { type: String, required: true, unique: true, trim: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },
    bio: { type: String, default: "" },
    avatar: { type: String, default: "" },
    course: { type: String, default: "" },
    college: { type: String, default: "" },
    year: { type: String, default: "" },
    location: { type: String, default: "" },
    github: { type: String, default: "" },
    linkedin: { type: String, default: "" },
    portfolio: { type: String, default: "" },
    skills: [{ type: String }],
    interests: [{ type: String }],
    role: { type: String, enum: ["student", "mentor", "admin"], default: "student" },
    availability: { type: String, default: "Open to collaborate" },
    projects: [{ type: mongoose.Schema.Types.ObjectId, ref: "Project" }],
    connections: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    notifications: [{ type: mongoose.Schema.Types.ObjectId, ref: "Notification" }],
    isVerified: { type: Boolean, default: false },
  },
  { timestamps: true }
);

userSchema.pre("save", async function (next) {
  if (!this.isModified("password")) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
