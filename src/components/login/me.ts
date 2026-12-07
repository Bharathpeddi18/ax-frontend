export const getCurrentUser = async (userId: string) => {
  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/auth/user/${userId}`,
    {
      method: 'GET',
      credentials: 'include',
    }
  );

  const responseJson = await response.json()

  if (!response.ok) {
    console.log(responseJson.message)
    return
  }

  return responseJson.user;
};