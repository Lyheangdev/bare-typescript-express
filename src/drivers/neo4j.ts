import neo4j, { type Driver } from "neo4j-driver";
import { NEO4J_CONF } from "../config";

let neoGraph: Driver;

const initNeo4JDriver = async () => {
  neoGraph = neo4j.driver(
    NEO4J_CONF.URL,
    neo4j.auth.basic(NEO4J_CONF.USERNAME, NEO4J_CONF.PASSWORD),
  );
  try {
    console.log(`Connection established`);
    await neoGraph.verifyConnectivity();
    const serverInfo = await neoGraph.getServerInfo();
    console.info(serverInfo);
  } catch (error) {
    console.error("❌ Connection failed:", error);
  }
};

const closeNeoGraphConnectAfterQuery = async () => {
  await neoGraph.close();
};

process.on("exit", async () => {
  await closeNeoGraphConnectAfterQuery();
});

export { initNeo4JDriver, closeNeoGraphConnectAfterQuery, neoGraph };
