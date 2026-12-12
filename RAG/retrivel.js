import { ChatCohere, CohereEmbeddings } from "@langchain/cohere";
import { Pinecone } from "@pinecone-database/pinecone";
import { HumanMessage, ToolMessage, AIMessage } from "@langchain/core/messages"
import "dotenv/config"

const userInput = "how was the Arav's first job experince ?"

// ------------ Initialize Embedding Model -----------------
const embeddings = new CohereEmbeddings({
  apiKey: process.env.COHERE_API_KEY,
  model: "embed-v5.0-fast",
});


const vector = await embeddings.embedQuery(userInput);

// ------------------- initialize Pinecode client -------------------

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const index = pc.index("cohort-rag");

// --------------- Query Pinecone index with vector ------------------

const results = await index.documents.search({
    topK: 3, 
    scoreBy : [{
        type: "dense_vector",
        fields: ['embedding'],
        values: vector
    }],
    includeFields : [ 'content']
})

// console.log(results);

// ------------------- initialize Chat Model -----------------
const model = new ChatCohere({
    model: "command-a-03-2025",
    apiKey : process.env.COHERE_API_KEY
})

const messages = [];

messages.push(new HumanMessage(userInput)) ;

messages.push(new ToolMessage({
    content : JSON.stringify(results)
}));

// const aiResponse = await model.invoke(messages);
// console.log(aiResponse.text);

const aiResponse = await model.stream(messages);

for await(const chunk of aiResponse){
    process.stdout.write(chunk.text);
}