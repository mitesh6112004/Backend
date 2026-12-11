import { PDFParse } from "pdf-parse"
import fs from "fs/promises"
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters"
import { CohereEmbeddings } from "@langchain/cohere"
import { Pinecone } from "@pinecone-database/pinecone";
import "dotenv/config"


const parser = new PDFParse({
    data : await fs.readFile("./story.pdf")
})


// --------------------- Extract All the text from PDF file -----------------
const text = (await parser.getText({pageJoiner : ""})).text;


// ------------------ split the text into chunks -------------------
const textSplitter = new RecursiveCharacterTextSplitter({
    chunkSize: 500,
    chunkOverlap: 100
})

const chunks = await textSplitter.splitText(text);

// console.log(chunks);

// ------------------ initialize embeddings [embedding model]---------------

const embeddings = new CohereEmbeddings({
  model: "embed-v5.0-fast",
  apiKey: process.env.COHERE_API_KEY,
});


// ------------------ Embed the text chunks into verctors --------------------
const vectors = await embeddings.embedDocuments(chunks);

console.log(vectors);

// ------------------- initialize Pinecode client -------------------

const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const index = pc.index("cohort-rag");

await index.documents.upsert({
    documents: vectors.map((vector,index) => {
        return {
            _id : `chunk-${index}`,
            embedding : vector,
            content : chunks[index]
        }
    })
})