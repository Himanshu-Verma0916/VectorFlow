// // chat controller will handle the chat interactions between the user and the system. 
// // It will use the extracted text and transcript to answer user queries using AI services like OpenAI or Groq SDK.
// // POST /api/chat/ask  - to ask a question based on the uploaded content

// // Body:
// // {
// //    "fileId":"123",
// //    "question":"What skills are mentioned in resume?"
// // }

const Groq = require("groq-sdk");
const File = require("../models/fileModel");
const Chat = require("../models/chatModel");

const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const askQuestion = async (req, res) => {

    try {

        const { fileId, question } = req.body;

        // validation
        if (!fileId || !question) {

            return res.status(400).json({
                success: false,
                message: "fileId and question are required"
            });
        }

        // find uploaded file
        const file = await File.findById(fileId);

        if (!file) {

            return res.status(404).json({
                success: false,
                message: "File not found"
            });
        }

        // extracted content
        const context =
            file.extractedText?.trim() || "";

        if (!context) {

            return res.status(400).json({
                success: false,
                message:
                    "No readable text found in uploaded file"
            });
        }

        // limit context size
        const limitedContext =
            context.substring(0, 12000);

        const completion =
            await client.chat.completions.create({

                model: "llama-3.1-8b-instant",

                messages: [

                    {
                        role: "system",
                        content: `
You are a helpful AI assistant.

Rules:
- Answer ONLY from provided context
- Make answers clean and readable
- Use bullet points when needed
- Use short paragraphs
- Highlight important information
- If answer not found say:
"Information not available in uploaded content."
`
                    },

                    {
                        role: "user",
                        content: `
You must answer ONLY using uploaded file content.

Uploaded File Content:
"""
${limitedContext}
"""

User Question:
"${question}"

Rules:
- Never say "I cannot see uploaded file"
- Never answer generically
- If image OCR is unclear,
  still explain best possible meaning
- If audio/video transcript exists,
  summarize it properly
- Use bullet points and formatting
`
                    }
                ],

                temperature: 0.3,
            });

        const answer =
            completion.choices[0].message.content;

        // =========================
        // SAVE CHAT HISTORY
        // =========================

        await Chat.create({

            userId: req.user.id,

            fileId,

            question,

            answer

        });

        return res.status(200).json({
            success: true,
            answer
        });

    } catch (error) {

        console.log(
            "Error in askQuestion:",
            error
        );

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

module.exports = { askQuestion };

// const Groq = require("groq-sdk");
// const File = require("../models/fileModel");
// const Chat = require("../models/chatModel");

// const client = new Groq({
//     apiKey: process.env.GROQ_API_KEY
// });

// const askQuestion = async (req, res) => {

//     try {

//         const { fileId, question } = req.body;

//         // validation
//         if (!fileId || !question) {

//             return res.status(400).json({
//                 success: false,
//                 message: "fileId and question are required"
//             });
//         }

//         // find file
//         const file = await File.findById(fileId);

//         if (!file) {

//             return res.status(404).json({
//                 success: false,
//                 message: "File not found"
//             });
//         }

//         // extracted content
//         const context =
//             file.extractedText?.trim() || "";

//         // handle empty extraction
//         if (!context) {

//             return res.status(400).json({
//                 success: false,
//                 message:
//                     "No readable text found in uploaded file"
//             });
//         }

//         // limit context size
//         const limitedContext =
//             context.substring(0, 12000);

//         const completion =
//             await client.chat.completions.create({

//                 model: "llama-3.1-8b-instant",

//                 messages: [

//                     {
//                         role: "system",
//                         content: `
//                             You are a helpful AI assistant.
                            
//                             Rules:
//                             - Answer ONLY from provided context
//                             - Make answers clean and readable
//                             - Use bullet points when needed
//                             - Use short paragraphs
//                             - Highlight important information
//                             - If answer not found say:
//                             "Information not available in uploaded content."
//                             `
//                     },

//                     {
//                         role: "user",
//                         content: `
//                             You must answer ONLY using uploaded file content.

//                             Uploaded File Content:
//                             """
//                             ${limitedContext}
//                             """
                            
//                             User Question:
//                             "${question}"

//                             Rules:
//                             - Never say "I cannot see uploaded file"
//                             - Never answer generically
//                             - If image OCR is unclear,
//                               still explain best possible meaning
//                             - If audio/video transcript exists,
//                               summarize it properly
//                             - Use bullet points and formatting
//                             `

//                     }
//                 ],

//                 temperature: 0.3,
//             });

//         const answer =
//             completion.choices[0].message.content;

//         return res.status(200).json({
//             success: true,
//             answer
//         });

//     } catch (error) {

//         console.log("Error in askQuestion:", error);

//         return res.status(500).json({
//             success: false,
//             message: error.message
//         });
//     }
// };

// module.exports = { askQuestion };

