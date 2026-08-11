const neo4j = require("neo4j-driver");

const uri = process.env.COGNODB_URI;
const username = process.env.COGNODB_USERNAME;
const password = process.env.COGNODB_PASSWORD;

if (!uri || !username || !password) {
  throw new Error(
    "Missing CognoDB environment variables. Check COGNODB_URI, COGNODB_USERNAME and COGNODB_PASSWORD."
  );
}

const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password),
  {
    disableLosslessIntegers: true
  }
);

async function verifyConnection() {
  const session = driver.session();

  try {
    const result = await session.run(
      "RETURN 1 AS result"
    );

    const value = result.records[0].get("result");

    console.log("CognoDB connected successfully.");
    console.log("Connection test result:", value);

    return true;
  } catch (error) {
    console.error("CognoDB connection failed:");
    console.error(error.message);

    return false;
  } finally {
    await session.close();
  }
}

async function closeDriver() {
  await driver.close();
}

module.exports = {
  driver,
  verifyConnection,
  closeDriver
};