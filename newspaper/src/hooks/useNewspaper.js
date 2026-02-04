import { useState } from 'react';
import axios from 'axios';

export const useNewspaper = () => {
  const [data, setData] = useState({ text: "", title: "" });
  const [loading, setLoading] = useState(false);

  const fetchRandomPaper = async () => {
    setLoading(true);
    try {
      const res = await axios.get('https://en.wikipedia.org/api/rest_v1/page/random/summary');
      setData({
        text: res.data.extract,
        title: res.data.title
      });
    } catch (err) {
      console.error("Fetch failed", err);
      setData({
        text: "The connection to the archives has been severed. Only silence remains in the halls of history.",
        title: "The Silent Gazette"
      });
    } finally {
      setLoading(false);
    }
  };

  return { ...data, loading, fetchRandomPaper };
};