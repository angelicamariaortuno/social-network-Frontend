import { API_URL } from '../config/api';
import { getToken } from './tokenService';

export const getPosts = async () => {
  const token = await getToken();

  const response = await fetch(`${API_URL}/posts`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error('Error al cargar publicaciones');
  }

  return data;
};
