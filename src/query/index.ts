import { neoGraph } from "../drivers/neo4j";

export const executeTestQueryGraph = async () => {
  let { records, summary } = await neoGraph.executeQuery(
    `
    CREATE (a:Person {name: $name})
    CREATE (b:Person {name: $friendName})
    CREATE (a)-[:KNOWS]->(b)
  `,
    { name: "Alice", friendName: "David" },
    { database: "neo4j" },
  );
  console.log(
    `Created ${summary.counters.updates().nodesCreated} nodes ` +
      `in ${summary.resultAvailableAfter} ms.`,
  );
};
