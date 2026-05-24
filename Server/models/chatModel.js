// models/chatModel.js

const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'User'
    },

    fileId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:'File'
    },

    question:String,
    answer:String

},{timestamps:true});

module.exports = mongoose.model(
    "Chat",
    chatSchema
);