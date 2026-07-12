const fs = require("fs");
const pdfParse = require('pdf-parse');
const File = require("../models/fileModel");

// const OpenAi = require("openai");
// const client = new OpenAi({
//     apiKey: process.env.OPENAI_API_KEY
// });
const Groq = require('groq-sdk');
const client = new Groq({
    apiKey: process.env.GROQ_API_KEY
});

const Tesseract = require("tesseract.js"); // for image text extraction
const Chat = require("../models/chatModel");

const uploadFile = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ success: false, message: "No file uploaded " });
        }

        // detecting file Types
        const isImage = req.file.mimetype.startsWith("image");
        const isVideo = req.file.mimetype.startsWith("video");
        const isAudio = req.file.mimetype.startsWith("audio");
        const isPDF = req.file.mimetype === "application/pdf";

        // initial placeholders
        let extractedText = "";
        let transcript = [];
        let summary = "";

        // pdf processing
        if (isPDF) {
            extractedText = await extractPDFText(req.file.path);
        }
        // audio/ video processing
        else if (isAudio || isVideo) {
            transcript = await generateTranscript(req.file.path);

            if (transcript.length > 0) {
                extractedText = transcript.map(item => item.text).join(" ");
            }else{
                extractedText = `
                    Audio/video uploaded successfully.

                    No transcript could be generated
                    from this file.
                    `; 
            }
        }
        // image processing
        else if (isImage) {
            extractedText = await generateImageText(req.file.path);
        }

        // // console.log("File Type:", req.file.mimetype);
        // // console.log("Extracted Text:", extractedText);
        // // console.log("Transcript:", transcript);
        
        //  after extracting text from file, we can generate summary using AI services like OpenAI or Groq SDK
        summary = await generateSummary(extractedText);

        //create new file
        const newFile = await File.create({
            fileName: req.file.filename,
            originalName: req.file.originalname,
            fileType: req.file.mimetype,
            filePath: req.file.path,
            fileSize: req.file.size,
            uploadedBy: req.user.id,
            extractedText,
            transcript,
            summary,
            processingStatus: "completed"
        });

        return res.status(201).json({ success: true, message: "File uploaded successfully", file: newFile, fileCategory: { isImage, isVideo, isAudio, isPDF } });

    } catch (error) {
        console.log(error);
        res.status(500).json({ success: false, message: error.message });
    }
}

// helper function for pdf extracting and processing 

const extractPDFText = async (filePath) => {
    try {
        const dataBuffer = fs.readFileSync(filePath);
        const pdfData = await pdfParse(dataBuffer);
        return pdfData.text;

    } catch (error) {
        console.log("Error extracting PDF text:", error);
        return "";
    }
}

// helper function for audio/ video transcript
// audio/video
// → Whisper API(groq-sdk) for transcription
// → transcript with timestamps

const generateTranscript = async (filepath) => {
    try {
        // // Placeholder for actual transcription logic using AI services
        // return [
        //     {
        //         text: "Transcript generation is currently not implemented.",
        //         start: 0,
        //         end: 0
        //     }
        // ];
        // send file to groq-sdk(instead of openai due to free tier limitations) API and get transcript with timestamps
        const transcription = await client.audio.transcriptions.create({
            file: fs.createReadStream(filepath),
            model: "whisper-large-v3",
            response_format: "verbose_json"

        });

        // extract segments from transcript with timestamps
        const transcript = transcription.segments?.map((segment) => ({
            text: segment.text,
            start: segment.start,
            end: segment.end
        })) || [];

        return transcript;

    } catch (error) {
        console.log("Error generating transcript:", error);
        return [];
    }

}

// helper function for image captioning
// OCR(Optical Character Recognition -tesseract.js) for text extraction from images
// npm install tesseract.js
const generateImageText = async (filePath) => {
    try {
        // Placeholder for actual image captioning logic using AI services
        const result = await Tesseract.recognize(filePath, 'eng');
        // return result.data.text;
        const extractedText = result.data.text.trim();
        if (!extractedText) {
            return `
                Image uploaded successfully.

                No readable text was detected in the image.
                The image may contain visuals, objects, screenshots,
                or unclear text.
                `;
        }
        return extractedText;

    } catch (error) {
        console.log("Error generating image text:", error);
        return "Unable to process image content.";
    }

}

const generateSummary = async (text) => {
    try {
        if (!text || text.trim() === "") {
            return "";
        }
        // limit text size
        const limitedText = text.substring(0, 12000); // limit to 12000 characters

        // send text to groq-sdk API and get summary (using a smaller model for cost efficiency, you can choose based on your needs)
        const completion = await client.chat.completions.create({
            model: "llama-3.1-8b-instant",
            messages: [
                {
                    role: "system",
                    content: "Generate a concise and meaningful summary of the provided content."
                },
                {
                    role: "user",
                    content: `Summarize the following text in one sentence: ${limitedText}`
                }
            ],
            temperature: 0.3,
        });
        return completion.choices[0].message.content; // final summary from AI model

    } catch (error) {
        console.log("Error generating summary:", error);
        return "";
    }
}


// controller for getting recent uploads, file details, deleting files etc. can be implemented similarly by interacting with the File model and using AI services for any additional processing if needed.

const getRecentUploads =async(req,res)=>{
    try{
        const uploadedFiles = await File.find({uploadedBy:req.user.id}).sort({createdAt:-1}).limit(5);
        return res.status(200).json({success:true, files:uploadedFiles});

    }catch(error){
        console.log(error);
        res.status(500).json({success:false, message:error.message});
    }
}

// controller for getting recent chats, chat details, deleting chats etc. can be implemented similarly by interacting with the Chat model and using AI services for any additional processing if needed.

const getChatHistory = async(req,res)=>{
    try{
        const chatHistory =await Chat.find({userId:req.user.id}).sort({createdAt:-1}).limit(5);
        return res.status(200).json({success:true, chats:chatHistory});

    }catch(error){
        console.log(error);
        res.status(500).json({success:false, message:error.message});
    }
}



// Now we have to do RAG(Retrieval Augmented Generation) for question answering based on extracted text and transcript.
//  We will implement a simple RAG mechanism where we will use the extracted text and transcript as context to answer user queries.

// orchestrating AI services : we use external api like tesseract.js, openai or groq to do the heavy lifting of understanding and generating responses based on the extracted content. We will send the extracted text and transcript as context to these APIs along with the user query to get relevant answers.


module.exports = { uploadFile, getRecentUploads, getChatHistory };
