import { Client } from "@elastic/elasticsearch";
import { PostIndex } from "../constant/post.constant";
import devLogger from "../libs/logger.libs";
import { title } from "process";
const postindex = PostIndex;

async function createIndex(client: Client) {
  try {
    const indexExists = await client.indices.exists({
      index: postindex,
    });
    if (indexExists) {
      devLogger.error("Index Already Exists");
    }
    const createindex = await client.indices.create({
      index: postindex,
      settings: {
        number_of_shards: 2,
        number_of_replicas: 2,
      },
      mappings: {
        properties: {
          name: { type: "text" },
          title: { type: "text" },
          body: { type: "text" },
          mongo_id: {type:"text"},
          tags: {
            type: "nested",
            properties: {
              tagsName: {
                type: "text",
              },
            },
          },
          code: {
            properties: {
              sample: {
                type: "text",
              },
              language: {
                type: "text",
              },
            },
          },
        },
      },
    });
    const isacknowledge = await createindex.acknowledged;
    if (isacknowledge) {
      devLogger.info("Index Created");
    }
  } catch (err) {
    devLogger.error(`Index cannot be created because of ${err}`);
  }
}
