const CheckAuth = async () => {
  try {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const response = await fetch(`${baseUrl}/me`,{
      method:'GET',
      headers: {
        "Content-Type": "application/json"
      },
      credentials: 'include'
    })

    if(!response.ok) throw new Error('No valid session');
    
    const user = await response.json()
    return user

  } catch (error) {
    console.error('Session verification failed:', error);
    throw error;
  }
}

export default CheckAuth