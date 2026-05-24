import React from 'react'

const BACLEND_URL = import.meta.env.VITE_BACKEND_URL;

const askQuestion =async(fileId, question)=>{
    try{
        const response = await fetch(`${BACLEND_URL}/api/chat/ask`, {
            method: 'POST',
            credentials: 'include', // Include cookies for authentication
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ fileId, question })
        });


        const result= await response.json();
        // handle backend errors
        if (!response.ok) {

            throw new Error(
                result.message || 'Failed to get answer'
            );
        }
        
        return result;

    } catch (error) {
        console.error('Error asking question:', error);
        throw error;
    }
};

export { askQuestion };
