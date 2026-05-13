// chat controller will handle the chat interactions between the user and the system. 
// It will use the extracted text and transcript to answer user queries using AI services like OpenAI or Groq SDK.
// POST /api/chat/ask  - to ask a question based on the uploaded content

// Body:
// {
//    "fileId":"123",
//    "question":"What skills are mentioned in resume?"
// }

const Grok = require("groq-sdk");
const File = require("../models/fileModel");

const client =new Grok({
    apiKey: process.env.GROQ_API_KEY
});

const askQuestion = async (req, res) => {
    try{
        const {fileId, question}= req.body;

        // validate input
        if(!fileId || !question){
            return res.status(400).json({success:false, message:"fileId and question are required"});
        }

        // find uploaded file
        const file = await File.findById(fileId);
        if(!file){
            return res.status(404).json({success:false, message:"File not found"});
        }

        // prepare context for AI model using extracted text and transcript
        const context=file.extractedText;
        
        const completion = await client.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages:[
                {
                    role:"system",
                    content:"You are a helpful assistant that answers questions based on the provided context. If answer not found, say 'Information not available in uploaded content.'"
                },
                {
                    role:"user",
                    content:`Context:${context} Question:${question}`
                }
            ],
            temperature:0.3,
        });
        // final answer from AI model
        const answer = completion.choices[0].message.content;

        res.status(200).json({success:true, answer});

    }catch(error){
        console.log("Error in askQuestion:", error);
        res.status(500).json({success:false, message:error.message});
    }
}

module.exports = { askQuestion };