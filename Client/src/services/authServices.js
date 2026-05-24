import React from 'react';
import { toast } from 'react-toastify';

const BACKEND_URL = import.meta.env.VITE_BACKEND_URL;
// Function to register a new user
const registerUser =async(name, email, password, profilePic) => {
  try{
    const response =await fetch(`${BACKEND_URL}/api/user/register`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include', // Include cookies in the request
      body: JSON.stringify({ name, email, password, profilePic })
    });
    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error('Error registering user:', error);
    return error;
  }
}

// Function to login a user
const loginUser =async(email, password, profilePic)=>{
  try{
    const response =await fetch(`${BACKEND_URL}/api/user/login`,{
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include', // Include cookies in the request
      body: JSON.stringify({ email, password, profilePic })
    });
    const userData = await response.json();
    return userData;

  }catch(error){
    console.error('Error logging in user:', error);
    return error;
  }
}


// Function to fetch user profile

const userProfile =async()=>{
  try {
    const response =await fetch(`${BACKEND_URL}/api/user/profile`,{
      method: 'GET',
      credentials: 'include' // Include cookies in the request
    });
    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error('Error fetching user profile:', error);
    return error;
  }
}

// Function to update user profile
const updateProfile =async(name, email, profilePic)=>{
  try {
    const response =await fetch(`${BACKEND_URL}/api/user/update-profile`,{
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      credentials: 'include', // Include cookies in the request
      body: JSON.stringify({ name, email, profilePic })
    });
    const userData = await response.json();
    return userData;
  } catch (error) {
    console.error('Error updating user profile:', error);
    return error;
  }
}

// Function to logout user
const logoutUser = async() => {
  try{
    // clear token from cookies
    const response =await fetch(`${BACKEND_URL}/api/user/logout`,{
      method:'DELETE',
      credentials:'include'
    });

    const data =await response.json();
    return data;

  }catch(error){
    console.error('Error logging out user:', error);
    return error;
  }
}

export { registerUser, loginUser, userProfile, updateProfile, logoutUser };
