const database = require("../config/database");

const {
  GET_ALL_DEVELOPERS,
  GET_DEVELOPER,
  GET_DEVELOPER_SKILLS,
  GET_DEVELOPER_PROJECTS,
  GET_DEVELOPER_COMPANIES,
  GET_DEVELOPER_PROJECT_SKILLS,
  GET_RECOMMENDED_DEVELOPERS,
  GET_SHARED_PROJECT_DEVELOPERS,
  GET_DEVELOPER_NETWORK
} = require("../queries/graphQueries");

async function runQuery(query, params = {}) {
  const session = database.driver.session();

  try {
    const result = await session.run(query, params);

    return result.records.map((record) => {
      const row = {};

      record.keys.forEach((key) => {
        row[key] = record.get(key);
      });

      return row;
    });
  } finally {
    await session.close();
  }
}

async function getDevelopers() {
  return runQuery(GET_ALL_DEVELOPERS);
}

async function getDeveloper(name) {
  const results = await runQuery(GET_DEVELOPER, { name });

  return results.length > 0 ? results[0] : null;
}

async function getDeveloperSkills(name) {
  return runQuery(GET_DEVELOPER_SKILLS, { name });
}

async function getDeveloperProjects(name) {
  return runQuery(GET_DEVELOPER_PROJECTS, { name });
}

async function getDeveloperCompanies(name) {
  return runQuery(GET_DEVELOPER_COMPANIES, { name });
}

async function getDeveloperProjectSkills(name) {
  return runQuery(GET_DEVELOPER_PROJECT_SKILLS, { name });
}

async function getRecommendedDevelopers(name) {
  return runQuery(GET_RECOMMENDED_DEVELOPERS, { name });
}

async function getSharedProjectDevelopers(name) {
  return runQuery(GET_SHARED_PROJECT_DEVELOPERS, { name });
}

async function getDeveloperNetwork(name) {
  const results = await runQuery(GET_DEVELOPER_NETWORK, { name });

  return results.length > 0 ? results[0] : null;
}

module.exports = {
  getDevelopers,
  getDeveloper,
  getDeveloperSkills,
  getDeveloperProjects,
  getDeveloperCompanies,
  getDeveloperProjectSkills,
  getRecommendedDevelopers,
  getSharedProjectDevelopers,
  getDeveloperNetwork
};