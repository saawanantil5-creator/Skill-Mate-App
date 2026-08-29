export const useFormValidation = (initialValues, onSubmit) => {
  const [values, setValues] = React.useState(initialValues);
  const [errors, setErrors] = React.useState({});
  const [touched, setTouched] = React.useState({});
  const [isSubmitting, setIsSubmitting] = React.useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setValues({
      ...values,
      [name]: type === "checkbox" ? checked : value,
    });

    if (touched[name]) {
      validateField(name, type === "checkbox" ? checked : value);
    }
  };

  const handleBlur = (e) => {
    const { name, value, type } = e.target;
    setTouched({
      ...touched,
      [name]: true,
    });
    validateField(name, type === "checkbox" ? e.target.checked : value);
  };

  const validateField = (name, value) => {
    let error = "";

    switch (name) {
      case "email":
        if (!value) {
          error = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = "Email is invalid";
        }
        break;
      case "password":
        if (!value) {
          error = "Password is required";
        } else if (value.length < 6) {
          error = "Password must be at least 6 characters";
        }
        break;
      case "confirmPassword":
        if (!value) {
          error = "Please confirm your password";
        } else if (value !== values.password) {
          error = "Passwords do not match";
        }
        break;
      case "name":
      case "fullName":
        if (!value) {
          error = "Name is required";
        } else if (value.length < 2) {
          error = "Name must be at least 2 characters";
        }
        break;
      case "username":
        if (!value) {
          error = "Username is required";
        } else if (value.length < 3) {
          error = "Username must be at least 3 characters";
        } else if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
          error = "Username can only contain letters, numbers, underscores, and hyphens";
        }
        break;
      case "phone":
        if (value && !/^[0-9]{10}$/.test(value.replace(/\D/g, ""))) {
          error = "Phone number must be 10 digits";
        }
        break;
      case "bio":
        if (value && value.length > 500) {
          error = "Bio must be less than 500 characters";
        }
        break;
      case "title":
      case "projectName":
        if (!value) {
          error = "Title is required";
        } else if (value.length < 3) {
          error = "Title must be at least 3 characters";
        }
        break;
      case "description":
        if (!value) {
          error = "Description is required";
        } else if (value.length < 10) {
          error = "Description must be at least 10 characters";
        }
        break;
      default:
        if (!value && name !== "remember") {
          error = `${name.charAt(0).toUpperCase() + name.slice(1)} is required`;
        }
    }

    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: error,
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    Object.keys(initialValues).forEach((key) => {
      const value = values[key];
      let error = "";

      if (key === "email") {
        if (!value) {
          error = "Email is required";
        } else if (!/\S+@\S+\.\S+/.test(value)) {
          error = "Email is invalid";
        }
      } else if (key === "password") {
        if (!value) {
          error = "Password is required";
        } else if (value.length < 6) {
          error = "Password must be at least 6 characters";
        }
      } else if (key === "confirmPassword") {
        if (!value) {
          error = "Please confirm your password";
        } else if (value !== values.password) {
          error = "Passwords do not match";
        }
      } else if (
        key === "name" ||
        key === "fullName"
      ) {
        if (!value) {
          error = "Name is required";
        } else if (value.length < 2) {
          error = "Name must be at least 2 characters";
        }
      } else if (key === "username") {
        if (!value) {
          error = "Username is required";
        } else if (value.length < 3) {
          error = "Username must be at least 3 characters";
        }
      } else if (!value && key !== "remember") {
        error = `${key.charAt(0).toUpperCase() + key.slice(1)} is required`;
      }

      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validateForm()) {
      setIsSubmitting(true);
      try {
        await onSubmit(values);
      } catch (error) {
        console.error("Form submission error:", error);
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setTouched({});
  };

  return {
    values,
    errors,
    touched,
    isSubmitting,
    handleChange,
    handleBlur,
    handleSubmit,
    setValues,
    resetForm,
    validateForm,
  };
};
