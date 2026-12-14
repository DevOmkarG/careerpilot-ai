export const JOB_BOARDS = [
  {
    id: "linkedin",
    name: "LinkedIn",
    buildUrl: (role) =>
      `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(role)}`,
  },
  {
    id: "indeed",
    name: "Indeed",
    buildUrl: (role) =>
      `https://www.indeed.com/jobs?q=${encodeURIComponent(role)}`,
  },
  {
    id: "naukri",
    name: "Naukri",
    buildUrl: (role) => {
      const slug = role
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return `https://www.naukri.com/${slug || "software"}-jobs`;
    },
  },
  {
    id: "internshala",
    name: "Internshala",
    buildUrl: (role) => {
      const slug = role
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "");
      return `https://internshala.com/internships/keywords-${slug || "software"}/`;
    },
  },
  {
    id: "glassdoor",
    name: "Glassdoor",
    buildUrl: (role) =>
      `https://www.glassdoor.com/Job/jobs.htm?sc.keyword=${encodeURIComponent(role)}`,
  },
];
