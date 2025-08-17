import { Client } from "@elastic/elasticsearch";
import { PostIndex } from "../constant/post.constant";
import devLogger from "../libs/logger.libs";
import { IPostElasticPayload } from "../elasticinterface/post.interface";
import { elasticClient } from "./connect";
import { IndexName } from "@elastic/elasticsearch/lib/api/types";
import { response } from "express";
import id from "zod/v4/locales/id.cjs";
import it from "zod/v4/locales/it.cjs";
const postindex = PostIndex;
async function savetoElastic(
  payload: IPostElasticPayload,
  elasticclient: Client
) {
  const saveResult = await elasticclient.index({
    index: postindex,
    document: {
      ...payload,
    },
  });
  return saveResult;
}
async function getElasticRecords(elasticClient: Client) {
  try {
    const response = await elasticClient.search({
      index: postindex,
      body: {
        query: {
          match_all: {},
        },
      },
    });

    const hitsArray =
      Array.isArray(response.hits.hits) && response.hits.hits.length > 0
        ? response.hits.hits
        : [];
    return hitsArray.map((item) => {
      return {
        source: item._source,
      };
    });
  } catch (err) {
    devLogger.error("Error while fetching the id");
  }
}

async function returnid(elasticClient: Client, title: string) {
  const respone = elasticClient.search({
    query: {
      match: {
        title: title,
      },
    },
    fields: ["_id"],
    _source: false,
  });
  return respone;
}

async function searchfromElastic(_id: any, elasticClient: Client) {
  const getresult = await elasticClient.get({
    id: _id,
    index: postindex,
  });
  return getresult._source;
}

export { savetoElastic, getElasticRecords, searchfromElastic, returnid };
