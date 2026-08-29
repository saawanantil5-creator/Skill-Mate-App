const calculateMatch = (studentSkills = [], requiredSkills = []) => {
  if (!studentSkills.length || !requiredSkills.length) return 0;

  const studentSet = new Set(studentSkills.map((skill) => skill.toLowerCase()));
  const matches = requiredSkills.filter((skill) => studentSet.has(skill.toLowerCase()));

  return Math.round((matches.length / requiredSkills.length) * 100);
};

export default calculateMatch;
