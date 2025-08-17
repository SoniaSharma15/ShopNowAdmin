import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { PROD } from "@/utils/constant";
import { setAllProducts } from "@/redux/prodSlice";

const useGetAllProducts = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await axios.get(`${PROD}/allget`);
        if (res.data.success) {
          dispatch(setAllProducts(res.data.products));
        }
      } catch (error) {
        console.error("Error :", error);
      }
    };

    fetchAllProducts();
  }, [dispatch]);
};

export default useGetAllProducts;