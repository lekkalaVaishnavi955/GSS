import axios from 'axios';

export const fetchData = async (page = 1, limit = 10) => {
  const response = await axios.get('https://jsonplaceholder.typicode.com/posts', {
    params: {
      _page: page,
      _limit: limit,
    },
  });
  return response.data;
};
