
import axios from "axios";

export const getJobs = async (query) => {
  try {
    const response = await axios.get(
      "https://jsearch.p.rapidapi.com/search",
      {
        params: {
          query: query,
          page: "1",
          num_pages: "1",
        },
        headers: {
            "X-RapidAPI-Key": 'bcf7e7eff1mshc92726747d31a68p1dac42jsn5687cd92c119',
            "X-RapidAPI-Host": "jsearch.p.rapidapi.com"
        },
      }
    );
    
    return response.data.data;
  } catch (error) {
    console.error(error);
    return [];
  }
};
