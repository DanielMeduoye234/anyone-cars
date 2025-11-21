const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';

export const fetchCars = async () => {
  try {
    const response = await fetch(`${API_URL}/cars`);
    if (!response.ok) {
      throw new Error('Failed to fetch cars');
    }
    return await response.json();
  } catch (error) {
    console.error('Error fetching cars:', error);
    return [];
  }
};

export const fetchCarById = async (id: number) => {
  try {
    const response = await fetch(`${API_URL}/cars/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch car');
    }
    return await response.json();
  } catch (error) {
    console.error(`Error fetching car with id ${id}:`, error);
    return null;
  }
};
