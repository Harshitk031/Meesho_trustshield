const API_URL = 'http://localhost:3000/api';

export const generateSeal = async (order_id) => {
  const response = await fetch(`${API_URL}/generate_seal`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ order_id }),
  });
  return response.json();
};

export const submitReturn = async (order_id, video_filename) => {
  const response = await fetch(`${API_URL}/submit_return`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ order_id, video_filename }),
  });
  return response.json();
};

export const getVerificationResult = async (order_id) => {
  const response = await fetch(`${API_URL}/get_verification_result?order_id=${order_id}`);
  return response.json();
};
