import { Client } from "@elastic/elasticsearch";
import { PostIndex } from "../constant/post.constant";
import devLogger from "../libs/logger.libs";
import { IPostElasticPayload } from "../elasticinterface/post.interface";
import { elasticClient } from "./connect";
import { IndexName } from "@elastic/elasticsearch/lib/api/types";
import { response } from "express";
import id from "zod/v4/locales/id.cjs";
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
  devLogger.info("Payload Saved");
}
async function returnId(
  elasticClient:Client
){
  try{
    const idarr: unknown[]=[]
    const response= await elasticClient.search({
      index:postindex,
      body:{
        query:{
              match_all: {},
     },
  
      },
    })
  
  const src= response.hits.hits;
  src.forEach((hit)=> {
    const source= hit._source
    idarr.push(source)
  })
  return idarr
  }
  catch(err){
    devLogger.error('Error while fetching the id')

  }
}


async function searchfromElastic(
  _id:any,
  indexName:string,
  elasticClient:Client
){
  const did= await returnId(elasticClient)
  const getresult= await elasticClient.get({
    id:_id,
    index: indexName,
  })
  devLogger.info(`The payload is ${getresult}`)
}

export { savetoElastic,returnId,searchfromElastic };
