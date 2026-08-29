import dotenv from "dotenv";
import mongoose from "mongoose";
import User from "./models/User.js";
import Project from "./models/Project.js";
import Skill from "./models/Skill.js";

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/skillmate");

    await User.deleteMany({});
    await Project.deleteMany({});
    await Skill.deleteMany({});

    const skills = [
      { name: "React", category: "Frontend", description: "Build modern UI with React" },
      { name: "Node.js", category: "Backend", description: "Server-side JavaScript" },
      { name: "MongoDB", category: "Database", description: "Document-based database" },
      { name: "JavaScript", category: "Programming", description: "Core web language" },
      { name: "UI/UX", category: "Design", description: "User interfaces and experience" },
      { name: "Python", category: "Programming", description: "General purpose scripting" },
      { name: "Express", category: "Backend", description: "Node.js web framework" },
      { name: "Figma", category: "Design", description: "Design and prototyping" },
    ];

    const insertedSkills = await Skill.insertMany(skills);

    const user1 = await User.create({
      name: "Aarav Sharma",
      username: "aarav",
      email: "aarav@example.com",
      password: "password123",
      course: "B.Tech Computer Science",
      college: "NIT Jaipur",
      location: "Jaipur",
      skills: ["React", "JavaScript", "UI/UX"],
      bio: "Frontend developer building engaging experiences.",
    });

    const user2 = await User.create({
      name: "Meera Singh",
      username: "meera",
      email: "meera@example.com",
      password: "password123",
      course: "B.E. Information Technology",
      college: "VIT Vellore",
      location: "Bengaluru",
      skills: ["Node.js", "Express", "MongoDB"],
      bio: "Backend engineer focused on scalable APIs.",
    });

    const project1 = await Project.create({
      title: "SkillMate Community Platform",
      description: "A platform for students to discover projects, connect, and collaborate effectively.",
      category: "Web Development",
      requiredSkills: ["React", "Node.js", "MongoDB"],
      tags: ["fullstack", "community", "students"],
      owner: user1._id,
      members: [user1._id],
      maxTeamSize: 5,
      status: "open",
    });

    await User.findByIdAndUpdate(user1._id, { $push: { projects: project1._id } });

    await Project.create({
      title: "AI Study Helper",
      description: "An app that helps students plan revision, track hackathons, and create tailored learning paths.",
      category: "AI",
      requiredSkills: ["Python", "UI/UX", "JavaScript"],
      tags: ["ai", "education"],
      owner: user2._id,
      members: [user2._id],
      maxTeamSize: 4,
      status: "open",
    });

    console.log("Seed data created successfully");
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
};

seedData();
