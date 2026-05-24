const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;

const uploadFile = async (file) => {

  try {

    const formData = new FormData();

    formData.append('file', file);

    const response = await fetch(
      `${BACKEND_URL}/api/file/upload`,
      {
        method: 'POST',
        credentials: 'include',
        body: formData
      }
    );

    const result = await response.json();

    if (!response.ok) {

      throw new Error(
        result.message || 'Upload failed'
      );
    }

    return result;

  } catch (error) {

    console.error(
      'Upload Error:',
      error
    );

    throw error;
  }
};

const getRecentUploads = async () => {

  try {

    const response = await fetch(
      `${BACKEND_URL}/api/file/recent-uploads`,
      {
        method: 'GET',
        credentials: 'include'
      }
    );

    const result = await response.json(); // limit to 5 recent uploads

    if (!response.ok) {

      throw new Error(
        result.message
      );
    }

    return result;

  } catch (error) {

    console.error(
      'Recent Upload Error:',
      error
    );

    throw error;
  }
};

const getChatHistory = async () => {

  try {

    const response = await fetch(
      `${BACKEND_URL}/api/file/chat-history`,
      {
        method: 'GET',
        credentials: 'include'
      }
    );

    const result = await response.json();

    if (!response.ok) {

      throw new Error(
        result.message
      );
    }

    return result;

  } catch (error) {

    console.error(
      'Chat History Error:',
      error
    );

    throw error;
  }
};

export {
  uploadFile,
  getRecentUploads,
  getChatHistory
};