const express = require("express");

const {
  getDevelopers,
  getDeveloper,
  getDeveloperSkills,
  getDeveloperProjects,
  getDeveloperCompanies,
  getDeveloperProjectSkills,
  getRecommendedDevelopers,
  getSharedProjectDevelopers,
  getDeveloperNetwork
} = require("../services/graphService");

const router = express.Router();

router.get("/developers", async (req, res) => {
  try {
    const developers = await getDevelopers();

    res.json({
      success: true,
      data: developers
    });
  } catch (error) {
    console.error("Error getting developers:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developers."
    });
  }
});

router.get("/developers/:name", async (req, res) => {
  try {
    const developer = await getDeveloper(req.params.name);

    if (!developer) {
      return res.status(404).json({
        success: false,
        message: "Developer not found."
      });
    }

    res.json({
      success: true,
      data: developer
    });
  } catch (error) {
    console.error("Error getting developer:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer."
    });
  }
});

router.get("/developers/:name/skills", async (req, res) => {
  try {
    const skills = await getDeveloperSkills(req.params.name);

    res.json({
      success: true,
      data: skills
    });
  } catch (error) {
    console.error("Error getting developer skills:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer skills."
    });
  }
});

router.get("/developers/:name/projects", async (req, res) => {
  try {
    const projects = await getDeveloperProjects(req.params.name);

    res.json({
      success: true,
      data: projects
    });
  } catch (error) {
    console.error("Error getting developer projects:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer projects."
    });
  }
});

router.get("/developers/:name/companies", async (req, res) => {
  try {
    const companies = await getDeveloperCompanies(req.params.name);

    res.json({
      success: true,
      data: companies
    });
  } catch (error) {
    console.error("Error getting developer companies:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer companies."
    });
  }
});

router.get("/developers/:name/project-skills", async (req, res) => {
  try {
    const projectSkills = await getDeveloperProjectSkills(req.params.name);

    res.json({
      success: true,
      data: projectSkills
    });
  } catch (error) {
    console.error("Error getting developer project skills:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer project skills."
    });
  }
});

router.get("/developers/:name/recommendations", async (req, res) => {
  try {
    const recommendations = await getRecommendedDevelopers(req.params.name);

    res.json({
      success: true,
      data: recommendations
    });
  } catch (error) {
    console.error("Error getting recommendations:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer recommendations."
    });
  }
});

router.get("/developers/:name/shared-projects", async (req, res) => {
  try {
    const developers = await getSharedProjectDevelopers(req.params.name);

    res.json({
      success: true,
      data: developers
    });
  } catch (error) {
    console.error("Error getting shared project developers:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get shared project developers."
    });
  }
});

router.get("/developers/:name/network", async (req, res) => {
  try {
    const network = await getDeveloperNetwork(req.params.name);

    res.json({
      success: true,
      data: network
    });
  } catch (error) {
    console.error("Error getting developer network:", error.message);

    res.status(500).json({
      success: false,
      message: "Failed to get developer network."
    });
  }
});

module.exports = router;