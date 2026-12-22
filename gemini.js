
const{ GoogleGenAI } =require("@google/genai");
require('dotenv').config()
const ai = new GoogleGenAI({apiKey:process.env.GEMINI_API});
async function apicall(query){

const interaction = await ai.interactions.create({
  model: "gemini-3.5-flash-lite",
  input: query,
});
return interaction.output_text 
}



module.exports=apicall