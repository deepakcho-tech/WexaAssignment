require("dotenv").config();

const database = require("../config/database");

const developers = [
  {
    id: "dev-001",
    name: "Bhavana Nagineni",
    title: "Senior Full Stack Java Developer",
    experience: "12+ years"
  },
  {
    id: "dev-002",
    name: "Arjun Rao",
    title: "Senior Backend Engineer",
    experience: "10+ years"
  },
  {
    id: "dev-003",
    name: "Priya Sharma",
    title: "Senior Full Stack Engineer",
    experience: "9+ years"
  },
  {
    id: "dev-004",
    name: "Michael Chen",
    title: "Cloud Software Engineer",
    experience: "8+ years"
  },
  {
    id: "dev-005",
    name: "Sarah Johnson",
    title: "Senior Java Developer",
    experience: "11+ years"
  }
];

const skills = [
  { name: "Java", category: "Programming Language" },
  { name: "Spring Boot", category: "Backend Framework" },
  { name: "React", category: "Frontend Framework" },
  { name: "JavaScript", category: "Programming Language" },
  { name: "TypeScript", category: "Programming Language" },
  { name: "Node.js", category: "Backend Runtime" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Neo4j", category: "Graph Database" },
  { name: "AWS", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "Kafka", category: "Messaging" },
  { name: "GraphQL", category: "API Technology" },
  { name: "Python", category: "Programming Language" }
];

const companies = [
  { name: "Virtual Solutions", industry: "Technology" },
  { name: "RBC Capital Markets", industry: "Financial Services" },
  { name: "Amazon", industry: "Technology" },
  { name: "Goldman Sachs", industry: "Financial Services" },
  { name: "FinTech Labs", industry: "Financial Technology" }
];

const projects = [
  {
    name: "Capital Markets Trading Platform",
    description:
      "A distributed platform supporting capital markets trading workflows and APIs.",
    status: "Completed",
    company: "RBC Capital Markets",
    skills: ["Java", "Spring Boot", "Kafka", "PostgreSQL", "Kubernetes"]
  },
  {
    name: "Candidate Intelligence Platform",
    description:
      "A graph-powered platform for discovering developer skills, projects and professional connections.",
    status: "Active",
    company: "Virtual Solutions",
    skills: ["Java", "Spring Boot", "React", "Neo4j", "GraphQL"]
  },
  {
    name: "Cloud Microservices Platform",
    description:
      "Cloud-native microservices deployed using containers and managed cloud infrastructure.",
    status: "Completed",
    company: "Amazon",
    skills: ["Java", "Spring Boot", "AWS", "Docker", "Kubernetes"]
  },
  {
    name: "Financial Data Processing System",
    description:
      "An event-driven system for processing financial data and asynchronous workflows.",
    status: "Completed",
    company: "Goldman Sachs",
    skills: ["Java", "Kafka", "Python", "PostgreSQL"]
  },
  {
    name: "E-Commerce Application",
    description:
      "A full-stack commerce application with product, customer and payment workflows.",
    status: "Active",
    company: "FinTech Labs",
    skills: ["React", "Node.js", "MongoDB", "JavaScript", "TypeScript"]
  }
];

const developerSkills = {
  "Bhavana Nagineni": [
    "Java",
    "Spring Boot",
    "React",
    "JavaScript",
    "TypeScript",
    "Node.js",
    "MongoDB",
    "PostgreSQL",
    "Neo4j",
    "AWS",
    "Docker",
    "Kubernetes",
    "Kafka",
    "GraphQL"
  ],
  "Arjun Rao": [
    "Java",
    "Spring Boot",
    "Kafka",
    "PostgreSQL",
    "Docker",
    "Kubernetes",
    "AWS"
  ],
  "Priya Sharma": [
    "Java",
    "Spring Boot",
    "React",
    "TypeScript",
    "GraphQL",
    "PostgreSQL",
    "AWS"
  ],
  "Michael Chen": [
    "Java",
    "AWS",
    "Docker",
    "Kubernetes",
    "Python",
    "Node.js"
  ],
  "Sarah Johnson": [
    "Java",
    "Spring Boot",
    "Kafka",
    "PostgreSQL",
    "GraphQL"
  ]
};

const developerProjects = {
  "Bhavana Nagineni": [
    "Capital Markets Trading Platform",
    "Candidate Intelligence Platform",
    "Cloud Microservices Platform",
    "E-Commerce Application"
  ],
  "Arjun Rao": [
    "Capital Markets Trading Platform",
    "Cloud Microservices Platform"
  ],
  "Priya Sharma": [
    "Candidate Intelligence Platform",
    "E-Commerce Application"
  ],
  "Michael Chen": [
    "Cloud Microservices Platform",
    "E-Commerce Application"
  ],
  "Sarah Johnson": [
    "Capital Markets Trading Platform",
    "Financial Data Processing System"
  ]
};

const developerCompanies = {
  "Bhavana Nagineni": [
    "Virtual Solutions",
    "RBC Capital Markets",
    "Goldman Sachs"
  ],
  "Arjun Rao": ["RBC Capital Markets", "Amazon"],
  "Priya Sharma": ["Virtual Solutions", "FinTech Labs"],
  "Michael Chen": ["Amazon", "FinTech Labs"],
  "Sarah Johnson": ["RBC Capital Markets", "Goldman Sachs"]
};

async function seed() {
  console.log("Starting seed function...");

  const session = database.driver.session();

  try {
    console.log("Clearing existing graph...");

    await session.run(`
      MATCH (n)
      DETACH DELETE n
    `);

    console.log("Creating developers...");

    await session.run(
      `
      UNWIND $developers AS developer
      CREATE (d:Developer {
        id: developer.id,
        name: developer.name,
        title: developer.title,
        experience: developer.experience
      })
      `,
      { developers }
    );

    console.log("Creating skills...");

    await session.run(
      `
      UNWIND $skills AS skill
      CREATE (s:Skill {
        name: skill.name,
        category: skill.category
      })
      `,
      { skills }
    );

    console.log("Creating companies...");

    await session.run(
      `
      UNWIND $companies AS company
      CREATE (c:Company {
        name: company.name,
        industry: company.industry
      })
      `,
      { companies }
    );

    console.log("Creating projects...");

    await session.run(
      `
      UNWIND $projects AS project
      MATCH (c:Company {name: project.company})
      CREATE (p:Project {
        name: project.name,
        description: project.description,
        status: project.status
      })
      CREATE (p)-[:OWNED_BY]->(c)
      `,
      { projects }
    );

    console.log("Creating developer-skill relationships...");

    for (const [developerName, skillNames] of Object.entries(
      developerSkills
    )) {
      await session.run(
        `
        MATCH (d:Developer {name: $developerName})
        UNWIND $skillNames AS skillName
        MATCH (s:Skill {name: skillName})
        CREATE (d)-[:HAS_SKILL]->(s)
        `,
        {
          developerName,
          skillNames
        }
      );
    }

    console.log("Creating developer-project relationships...");

    for (const [developerName, projectNames] of Object.entries(
      developerProjects
    )) {
      await session.run(
        `
        MATCH (d:Developer {name: $developerName})
        UNWIND $projectNames AS projectName
        MATCH (p:Project {name: projectName})
        CREATE (d)-[:WORKED_ON]->(p)
        `,
        {
          developerName,
          projectNames
        }
      );
    }

    console.log("Creating project-skill relationships...");

    for (const project of projects) {
      await session.run(
        `
        MATCH (p:Project {name: $projectName})
        UNWIND $skillNames AS skillName
        MATCH (s:Skill {name: skillName})
        CREATE (p)-[:USES_SKILL]->(s)
        `,
        {
          projectName: project.name,
          skillNames: project.skills
        }
      );
    }

    console.log("Creating developer-company relationships...");

    for (const [developerName, companyNames] of Object.entries(
      developerCompanies
    )) {
      await session.run(
        `
        MATCH (d:Developer {name: $developerName})
        UNWIND $companyNames AS companyName
        MATCH (c:Company {name: companyName})
        CREATE (d)-[:WORKED_FOR]->(c)
        `,
        {
          developerName,
          companyNames
        }
      );
    }

    console.log("Checking graph...");

    const nodeResult = await session.run(`
      MATCH (n)
      RETURN count(n) AS count
    `);

    const relationshipResult = await session.run(`
      MATCH ()-[r]->()
      RETURN count(r) AS count
    `);

    const nodeCount = nodeResult.records[0].get("count");
    const relationshipCount =
      relationshipResult.records[0].get("count");

    console.log("----------------------------------------");
    console.log("Seed completed successfully.");
    console.log("Nodes:", nodeCount);
    console.log("Relationships:", relationshipCount);
    console.log("----------------------------------------");
  } catch (error) {
    console.error("----------------------------------------");
    console.error("SEED ERROR");
    console.error(error);
    console.error("----------------------------------------");

    process.exitCode = 1;
  } finally {
    await session.close();
    await database.closeDriver();
  }
}

console.log("WEXA AI CognoDB Seed");

seed().catch((error) => {
  console.error("UNHANDLED SEED ERROR:");
  console.error(error);
  process.exitCode = 1;
});