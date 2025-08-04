import { Client } from "@elastic/elasticsearch";
import { PostIndex } from "../constant/post.constant";
import devLogger from "../libs/logger.libs";
import { IPostElasticPayload } from "../elasticinterface/post.interface";
const postindex= PostIndex
async function savetoElastic(payload:IPostElasticPayload,elasticclient:Client) {
    const saveResult= await elasticclient.index({
        index:postindex,
        document:{
            ...payload
        }
    })
    devLogger.info('Payload Saved')
    
}
export { savetoElastic}
