const mongoose = require("mongoose");

const fileSchema = new mongoose.Schema({

    fileName: {
        type: String,
        required: true,
    },

    originalName: {
        type: String,
        required: true,
    },

    fileType: {
        type: String,
        required: true,
    },

    filePath: {
        type: String,
        required: true,
    },

    fileSize: {
        type: Number,
    },

    uploadedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },

    extractedText: {
        type: String,
        default: "",
    },

    summary: {
        type: String,
        default: "",
    },

    transcript: [
        {
            text: {
                type: String,
            },

            start: {
                type: Number,
            },

            end: {
                type: Number,
            }
        }
    ],

    processingStatus: {
        type: String,
        enum: ["pending","processing", "completed", "failed"],
        default: "pending",
    }

}, {
    timestamps: true,
});

module.exports = mongoose.model("File", fileSchema);