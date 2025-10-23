import { useEffect, useState } from "react";
import axios from "axios";

const useProducts = () => {
  const [top, setTop] = useState([]);
  const [bottom,setBottom]=useState([])
  const [access,setAccess]=useState([])
  const [Shoes,setShoes]=useState([])

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const url = "http://localhost:3000/products";
  const url2="http://localhost:3000/bottomwear";
  const url3="http://localhost:3000/Accessories";
  const url4="http://localhost:3000/Shoes"


  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const res = await axios.get(url);
        const res2=await axios.get(url2)
        const res3=await axios.get(url3);
        const res4=await axios.get(url4);
        setTop(res.data); 
        setBottom(res2.data);
        setAccess(res3.data)
        setShoes(res4.data)
      } catch (err) {
        setError("Error fetching data");
      } finally {
        setIsLoading(false);
      }
    };

    fetchData();
  }, [url,url2,url3,url4]);



  return { top, isLoading, error, setTop ,bottom,access,Shoes};

  
};

export default useProducts;
