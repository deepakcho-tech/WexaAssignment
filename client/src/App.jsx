import { useEffect, useState } from "react";
import "./App.css";

const API_URL = "http://localhost:5001/api";

function App() {
  const [developers, setDevelopers] = useState([]);
  const [selectedDeveloper, setSelectedDeveloper] = useState(null);

  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [projectSkills, setProjectSkills] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const [sharedProjects, setSharedProjects] = useState([]);
  const [network, setNetwork] = useState(null);

  const [loadingDevelopers, setLoadingDevelopers] = useState(true);
  const [loadingProfile, setLoadingProfile] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDevelopers();
  }, []);

  async function loadDevelopers() {
    try {
      setLoadingDevelopers(true);
      setError("");

      const response = await fetch(`${API_URL}/developers`);

      if (!response.ok) {
        throw new Error("Unable to load developers.");
      }

      const result = await response.json();

      setDevelopers(result.data || []);

      if (result.data && result.data.length > 0) {
        loadDeveloper(result.data[0].name);
      }
    } catch (err) {
      console.error(err);
      setError("Unable to connect to the WEXA backend.");
    } finally {
      setLoadingDevelopers(false);
    }
  }

  async function loadDeveloper(name) {
    try {
      setLoadingProfile(true);
      setError("");

      const encodedName = encodeURIComponent(name);

      const [
        developerResponse,
        skillsResponse,
        projectsResponse,
        companiesResponse,
        projectSkillsResponse,
        recommendationsResponse,
        sharedProjectsResponse,
        networkResponse
      ] = await Promise.all([
        fetch(`${API_URL}/developers/${encodedName}`),
        fetch(`${API_URL}/developers/${encodedName}/skills`),
        fetch(`${API_URL}/developers/${encodedName}/projects`),
        fetch(`${API_URL}/developers/${encodedName}/companies`),
        fetch(`${API_URL}/developers/${encodedName}/project-skills`),
        fetch(`${API_URL}/developers/${encodedName}/recommendations`),
        fetch(`${API_URL}/developers/${encodedName}/shared-projects`),
        fetch(`${API_URL}/developers/${encodedName}/network`)
      ]);

      if (!developerResponse.ok) {
        throw new Error("Developer could not be loaded.");
      }

      const developerResult = await developerResponse.json();
      const skillsResult = await skillsResponse.json();
      const projectsResult = await projectsResponse.json();
      const companiesResult = await companiesResponse.json();
      const projectSkillsResult = await projectSkillsResponse.json();
      const recommendationsResult = await recommendationsResponse.json();
      const sharedProjectsResult = await sharedProjectsResponse.json();
      const networkResult = await networkResponse.json();

      setSelectedDeveloper(developerResult.data);
      setSkills(skillsResult.data || []);
      setProjects(projectsResult.data || []);
      setCompanies(companiesResult.data || []);
      setProjectSkills(projectSkillsResult.data || []);
      setRecommendations(recommendationsResult.data || []);
      setSharedProjects(sharedProjectsResult.data || []);
      setNetwork(networkResult.data || null);
    } catch (err) {
      console.error(err);
      setError("Unable to load developer information.");
    } finally {
      setLoadingProfile(false);
    }
  }

  function handleDeveloperChange(event) {
    loadDeveloper(event.target.value);
  }

  return (
    <div className="app">
      <header className="topbar">
        <div>
          <div className="brand">WEXA AI</div>
          <div className="brand-subtitle">CognoDB Developer Graph Explorer</div>
        </div>

        <div className="connection-status">
          <span className="status-dot"></span>
          CognoDB Connected
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div>
            <p className="eyebrow">GRAPH INTELLIGENCE PLATFORM</p>

            <h1>
              Explore the
              <span> developer network.</span>
            </h1>

            <p className="hero-description">
              Discover skills, projects, companies and meaningful connections
              across a graph-powered developer ecosystem.
            </p>
          </div>

          <div className="hero-stat">
            <strong>{developers.length}</strong>
            <span>Developers</span>
          </div>
        </section>

        {error && (
          <div className="error-box">
            <strong>Connection Error</strong>
            <p>{error}</p>
            <button onClick={loadDevelopers}>Try Again</button>
          </div>
        )}

        <section className="selector-card">
          <div>
            <p className="section-label">SELECT DEVELOPER</p>
            <h2>Developer Profile</h2>
          </div>

          <select
            value={selectedDeveloper?.name || ""}
            onChange={handleDeveloperChange}
            disabled={loadingDevelopers}
          >
            {loadingDevelopers && <option>Loading developers...</option>}

            {!loadingDevelopers &&
              developers.map((developer) => (
                <option key={developer.id} value={developer.name}>
                  {developer.name}
                </option>
              ))}
          </select>
        </section>

        {loadingProfile ? (
          <div className="loading">
            <div className="spinner"></div>
            <p>Exploring the developer graph...</p>
          </div>
        ) : selectedDeveloper ? (
          <>
            <section className="profile-card">
              <div className="avatar">
                {selectedDeveloper.name
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)
                  .toUpperCase()}
              </div>

              <div className="profile-main">
                <p className="profile-label">DEVELOPER</p>
                <h2>{selectedDeveloper.name}</h2>
                <p className="title">{selectedDeveloper.title}</p>
              </div>

              <div className="experience">
                <span>Experience</span>
                <strong>{selectedDeveloper.experience}</strong>
              </div>
            </section>

            <section className="stats-grid">
              <StatCard number={skills.length} label="Skills" />
              <StatCard number={projects.length} label="Projects" />
              <StatCard number={companies.length} label="Companies" />
              <StatCard
                number={recommendations.length}
                label="Recommendations"
              />
            </section>

            <div className="content-grid">
              <section className="card">
                <div className="card-header">
                  <div>
                    <p className="section-label">EXPERTISE</p>
                    <h3>Skills</h3>
                  </div>
                  <span className="count">{skills.length}</span>
                </div>

                {skills.length > 0 ? (
                  <div className="tag-list">
                    {skills.map((skill, index) => (
                      <div className="skill-tag" key={`${skill.name}-${index}`}>
                        <strong>{skill.name}</strong>
                        <span>{skill.category}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState message="No skills found." />
                )}
              </section>

              <section className="card">
                <div className="card-header">
                  <div>
                    <p className="section-label">WORK HISTORY</p>
                    <h3>Companies</h3>
                  </div>
                  <span className="count">{companies.length}</span>
                </div>

                {companies.length > 0 ? (
                  <div className="list">
                    {companies.map((company, index) => (
                      <div className="list-item" key={`${company.name}-${index}`}>
                        <div className="item-icon">C</div>
                        <div>
                          <strong>{company.name}</strong>
                          <span>{company.industry}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <EmptyState message="No companies found." />
                )}
              </section>
            </div>

            <section className="card">
              <div className="card-header">
                <div>
                  <p className="section-label">PROJECT EXPERIENCE</p>
                  <h3>Projects</h3>
                </div>
                <span className="count">{projects.length}</span>
              </div>

              {projects.length > 0 ? (
                <div className="project-grid">
                  {projects.map((project, index) => (
                    <div className="project-card" key={`${project.name}-${index}`}>
                      <div className="project-top">
                        <span className="project-number">
                          {String(index + 1).padStart(2, "0")}
                        </span>

                        {project.status && (
                          <span className="status-badge">
                            {project.status}
                          </span>
                        )}
                      </div>

                      <h4>{project.name}</h4>

                      <p>
                        {project.description ||
                          "Graph-connected project experience."}
                      </p>

                      {project.company && (
                        <div className="project-company">
                          <span>Company</span>
                          <strong>{project.company}</strong>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState message="No projects found." />
              )}
            </section>

            <section className="card graph-card">
              <div className="card-header">
                <div>
                  <p className="section-label">GRAPH TRAVERSAL</p>
                  <h3>Project → Skill Connections</h3>
                </div>
                <span className="count">{projectSkills.length}</span>
              </div>

              <p className="card-description">
                This view demonstrates a multi-hop graph traversal from a
                developer to projects and then to the skills used by those
                projects.
              </p>

              {projectSkills.length > 0 ? (
                <div className="connection-list">
                  {projectSkills.map((connection, index) => (
                    <div
                      className="connection-row"
                      key={`${connection.project}-${connection.skill}-${index}`}
                    >
                      <span className="node project-node">
                        {connection.project}
                      </span>

                      <span className="arrow">→</span>

                      <span className="node skill-node">
                        {connection.skill}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <EmptyState message="No project-skill connections found." />
              )}
            </section>

            <div className="content-grid">
              <section className="card">
                <div className="card-header">
                  <div>
                    <p className="section-label">GRAPH MATCHING</p>
                    <h3>Recommended Developers</h3>
                  </div>
                  <span className="count">{recommendations.length}</span>
                </div>

                <p className="card-description">
                  Developers connected through shared skills.
                </p>

                {recommendations.length > 0 ? (
                  <div className="recommendation-list">
                    {recommendations.map((developer, index) => (
                      <button
                        className="recommendation"
                        key={`${developer.id}-${index}`}
                        onClick={() => loadDeveloper(developer.name)}
                      >
                        <div className="mini-avatar">
                          {developer.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div className="recommendation-info">
                          <strong>{developer.name}</strong>
                          <span>{developer.title}</span>
                        </div>

                        <div className="match-score">
                          {developer.sharedSkillCount || 0}
                          <small>shared</small>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <EmptyState message="No recommendations found." />
                )}
              </section>

              <section className="card">
                <div className="card-header">
                  <div>
                    <p className="section-label">COLLABORATION</p>
                    <h3>Shared Projects</h3>
                  </div>
                  <span className="count">{sharedProjects.length}</span>
                </div>

                <p className="card-description">
                  Developers connected through projects they worked on
                  together.
                </p>

                {sharedProjects.length > 0 ? (
                  <div className="recommendation-list">
                    {sharedProjects.map((developer, index) => (
                      <button
                        className="recommendation"
                        key={`${developer.id}-${index}`}
                        onClick={() => loadDeveloper(developer.name)}
                      >
                        <div className="mini-avatar">
                          {developer.name
                            .split(" ")
                            .map((part) => part[0])
                            .join("")
                            .slice(0, 2)}
                        </div>

                        <div className="recommendation-info">
                          <strong>{developer.name}</strong>
                          <span>{developer.title}</span>
                        </div>

                        <div className="match-score">
                          {developer.sharedProjectCount || 0}
                          <small>projects</small>
                        </div>
                      </button>
                    ))}
                  </div>
                ) : (
                  <EmptyState message="No shared projects found." />
                )}
              </section>
            </div>

            <section className="network-section">
              <div className="network-header">
                <div>
                  <p className="section-label">NETWORK OVERVIEW</p>
                  <h2>Developer Network</h2>
                  <p>
                    A consolidated view of the relationships discovered in
                    CognoDB.
                  </p>
                </div>
              </div>

              <div className="network-visual">
                <div className="network-center">
                  <div className="network-avatar">
                    {selectedDeveloper.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")
                      .slice(0, 2)}
                  </div>
                  <strong>{selectedDeveloper.name}</strong>
                  <span>Developer</span>
                </div>

                <div className="network-column">
                  <NetworkNode
                    title="Skills"
                    count={skills.length}
                    items={skills.slice(0, 5).map((skill) => skill.name)}
                  />

                  <NetworkNode
                    title="Projects"
                    count={projects.length}
                    items={projects.slice(0, 5).map((project) => project.name)}
                  />
                </div>

                <div className="network-column">
                  <NetworkNode
                    title="Companies"
                    count={companies.length}
                    items={companies.slice(0, 5).map(
                      (company) => company.name
                    )}
                  />

                  <NetworkNode
                    title="Connections"
                    count={
                      recommendations.length + sharedProjects.length
                    }
                    items={[
                      `${recommendations.length} skill matches`,
                      `${sharedProjects.length} project matches`
                    ]}
                  />
                </div>
              </div>
            </section>
          </>
        ) : (
          !loadingDevelopers && (
            <div className="empty-page">
              <h2>No developers found</h2>
              <p>The graph database does not contain developer data yet.</p>
            </div>
          )
        )}
      </main>

      <footer>
        <div>WEXA AI · CognoDB Graph Application</div>
        <div>Powered by React + Express + Neo4j Driver</div>
      </footer>
    </div>
  );
}

function StatCard({ number, label }) {
  return (
    <div className="stat-card">
      <strong>{number}</strong>
      <span>{label}</span>
    </div>
  );
}

function EmptyState({ message }) {
  return <div className="empty-state">{message}</div>;
}

function NetworkNode({ title, count, items }) {
  return (
    <div className="network-node">
      <div className="network-node-header">
        <strong>{title}</strong>
        <span>{count}</span>
      </div>

      <div className="network-items">
        {items.length > 0 ? (
          items.map((item, index) => <span key={index}>{item}</span>)
        ) : (
          <span>No connections</span>
        )}
      </div>
    </div>
  );
}

export default App;
