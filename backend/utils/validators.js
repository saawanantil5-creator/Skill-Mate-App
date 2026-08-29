import { body } from "express-validator";

export const registerValidation = [
  body("name").trim().notEmpty().withMessage("Name is required").isLength({ min: 2 }).withMessage("Name must be at least 2 characters"),
  body("username").trim().notEmpty().withMessage("Username is required").isLength({ min: 3 }).withMessage("Username must be at least 3 characters"),
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").isLength({ min: 6 }).withMessage("Password must be at least 6 characters"),
  body("confirmPassword").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("Passwords do not match");
    }
    return true;
  }),
  body("course").optional().trim(),
  body("college").optional().trim(),
  body("location").optional().trim(),
  body("skills").optional().isArray(),
];

export const loginValidation = [
  body("email").isEmail().withMessage("Valid email is required"),
  body("password").notEmpty().withMessage("Password is required"),
];

export const projectValidation = [
  body("title").trim().notEmpty().withMessage("Project title is required"),
  body("description").trim().notEmpty().withMessage("Description is required").isLength({ min: 20 }).withMessage("Description must be at least 20 characters"),
  body("category").trim().notEmpty().withMessage("Category is required"),
  body("requiredSkills").isArray({ min: 1 }).withMessage("At least one required skill is required"),
  body("maxTeamSize").isInt({ min: 2 }).withMessage("Maximum team size must be at least 2"),
];
