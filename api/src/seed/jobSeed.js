const Job = require("../model/JobSchema");
const { WORKTYPE, WORKSTATUS } = require("../constraint");

const jobSeeds = [
  {
    title: "Senior Full Stack Developer",
    description:
      "We are looking for an experienced Full Stack Developer to join our dynamic team. The ideal candidate will have a strong background in both frontend and backend development, with a passion for creating scalable web applications.",
    work_field: "Information Technology",
    job_requirements: `
      <section class="qualifications">
        <h3>Qualifications</h3>
        <ul>
          <li>Bachelor's degree in Computer Science or related field</li>
          <li>Master's degree is a plus</li>
          <li>Minimum 5 years of experience in full-stack development</li>
        </ul>
      </section>

      <section class="skills">
        <h3>Required Skills</h3>
        <ul>
          <li>Proficient in JavaScript/TypeScript</li>
          <li>Experience with React.js and Node.js</li>
          <li>Strong knowledge of MongoDB and SQL databases</li>
          <li>Excellent problem-solving abilities</li>
          <li>Git version control</li>
          <li>REST API design</li>
        </ul>
      </section>

      <section class="experience">
        <h3>Experience</h3>
        <ul>
          <li>Led development teams of 3+ members</li>
          <li>Deployed and maintained cloud infrastructure</li>
          <li>Implemented microservices architecture</li>
          <li>Agile development methodology</li>
        </ul>
      </section>
    `,
    salary_range: "$80,000 - $120,000",
    type: WORKTYPE.VALUES[0], // Assuming first value is "FULL_TIME"
    urgent: true,
    status: WORKSTATUS.DEFAULT,
  },
  {
    title: "Digital Marketing Specialist",
    description:
      "We're seeking a creative and data-driven Digital Marketing Specialist to develop and implement marketing strategies across various digital platforms. The ideal candidate will have a strong understanding of current digital marketing trends and analytics.",
    work_field: "Marketing",
    job_requirements: `
      <section class="qualifications">
        <h3>Qualifications</h3>
        <ul>
          <li>Bachelor's degree in Marketing, Business, or related field</li>
          <li>Digital Marketing certifications (Google Analytics, Facebook Blueprint)</li>
          <li>3+ years of experience in digital marketing</li>
        </ul>
      </section>
      <section class="skills">
        <h3>Required Skills</h3>
        <ul>
          <li>SEO/SEM marketing</li>
          <li>Social media marketing</li>
          <li>Content strategy</li>
          <li>Email marketing</li>
          <li>Google Analytics</li>
          <li>A/B testing</li>
          <li>Marketing automation tools</li>
        </ul>
      </section>
      <section class="experience">
        <h3>Experience</h3>
        <ul>
          <li>Managed successful PPC campaigns</li>
          <li>Increased organic traffic by 50%+</li>
          <li>Created and managed content calendars</li>
          <li>Experience with marketing budget management</li>
        </ul>
      </section>
    `,
    salary_range: "$60,000 - $85,000",
    type: WORKTYPE.VALUES[0], // Assuming first value is "FULL_TIME"
    urgent: false,
    status: WORKSTATUS.DEFAULT,
  },
];

const seedJobs = async () => {
  try {
    await Job.deleteMany({});

    const createdJobs = await Job.insertMany(jobSeeds);
    console.log("✅ Jobs seeded successfully!");
    console.log(`📊 ${createdJobs.length} jobs created`);

    return createdJobs;
  } catch (error) {
    console.error("❌ Error seeding jobs:", error);
    throw error;
  }
};

module.exports = seedJobs;
