const GET_ALL_DEVELOPERS = `
  MATCH (d:Developer)
  RETURN
    d.id AS id,
    d.name AS name,
    d.title AS title,
    d.experience AS experience
  ORDER BY d.name
`;

const GET_DEVELOPER = `
  MATCH (d:Developer {name: $name})
  RETURN
    d.id AS id,
    d.name AS name,
    d.title AS title,
    d.experience AS experience
  LIMIT 1
`;

const GET_DEVELOPER_SKILLS = `
  MATCH (d:Developer {name: $name})-[:HAS_SKILL]->(s:Skill)
  RETURN
    s.name AS name,
    s.category AS category
  ORDER BY s.name
`;

const GET_DEVELOPER_PROJECTS = `
  MATCH (d:Developer {name: $name})-[:WORKED_ON]->(p:Project)
  OPTIONAL MATCH (p)-[:OWNED_BY]->(c:Company)
  RETURN
    p.name AS name,
    p.description AS description,
    p.status AS status,
    c.name AS company
  ORDER BY p.name
`;

const GET_DEVELOPER_COMPANIES = `
  MATCH (d:Developer {name: $name})-[:WORKS_AT|WORKED_FOR]->(c:Company)
  RETURN DISTINCT
    c.name AS name,
    c.industry AS industry
  ORDER BY c.name
`;

const GET_DEVELOPER_PROJECT_SKILLS = `
  MATCH (d:Developer {name: $name})
        -[:WORKED_ON]->(p:Project)
        -[:USES_SKILL]->(s:Skill)
  RETURN DISTINCT
    p.name AS project,
    s.name AS skill
  ORDER BY project, skill
`;

const GET_RECOMMENDED_DEVELOPERS = `
  MATCH (target:Developer {name: $name})
        -[:HAS_SKILL]->(s:Skill)
        <-[:HAS_SKILL]-(other:Developer)
  WHERE target <> other
  WITH
    other,
    collect(DISTINCT s.name) AS sharedSkills
  RETURN
    other.id AS id,
    other.name AS name,
    other.title AS title,
    other.experience AS experience,
    sharedSkills,
    size(sharedSkills) AS sharedSkillCount
  ORDER BY sharedSkillCount DESC, other.name
  LIMIT 10
`;

const GET_SHARED_PROJECT_DEVELOPERS = `
  MATCH (target:Developer {name: $name})
        -[:WORKED_ON]->(p:Project)
        <-[:WORKED_ON]-(other:Developer)
  WHERE target <> other
  WITH
    other,
    collect(DISTINCT p.name) AS sharedProjects
  RETURN
    other.id AS id,
    other.name AS name,
    other.title AS title,
    sharedProjects,
    size(sharedProjects) AS sharedProjectCount
  ORDER BY sharedProjectCount DESC, other.name
  LIMIT 10
`;

const GET_DEVELOPER_NETWORK = `
  MATCH (d:Developer {name: $name})
  OPTIONAL MATCH (d)-[:HAS_SKILL]->(s:Skill)
  OPTIONAL MATCH (d)-[:WORKED_ON]->(p:Project)
  OPTIONAL MATCH (d)-[:WORKS_AT|WORKED_FOR]->(c:Company)
  RETURN
    d {
      .id,
      .name,
      .title,
      .experience
    } AS developer,
    collect(DISTINCT s {
      .name,
      .category
    }) AS skills,
    collect(DISTINCT p {
      .name,
      .description,
      .status
    }) AS projects,
    collect(DISTINCT c {
      .name,
      .industry
    }) AS companies
`;

module.exports = {
  GET_ALL_DEVELOPERS,
  GET_DEVELOPER,
  GET_DEVELOPER_SKILLS,
  GET_DEVELOPER_PROJECTS,
  GET_DEVELOPER_COMPANIES,
  GET_DEVELOPER_PROJECT_SKILLS,
  GET_RECOMMENDED_DEVELOPERS,
  GET_SHARED_PROJECT_DEVELOPERS,
  GET_DEVELOPER_NETWORK
};