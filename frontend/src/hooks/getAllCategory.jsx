import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";
import { setAllCategory } from "@/redux/catSlice";
import { CATE } from "@/utils/constant";

const useGetAllCategory = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllCategory = async () => {
      try {
        const res = await axios.get(`${CATE}/allget`);
        if (res.data.success) {
          dispatch(setAllCategory(res.data.categ));
        }
      } catch (error) {
        console.error("Upload error:", error);
      }
    };

    fetchAllCategory();
  }, [dispatch]);
};

export default useGetAllCategory;