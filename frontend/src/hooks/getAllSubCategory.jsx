import { useEffect } from "react";
import { useDispatch } from "react-redux";
import axios from "axios";

import { SUBCATE } from "@/utils/constant";
import { setAllSubCategory } from "@/redux/subCatSlice";

const useGetAllSubCategory = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    const fetchAllSubCategory = async () => {
      try {
        const res = await axios.get(`${SUBCATE}/allget`);
        if (res.data.success) {
          dispatch(setAllSubCategory(res.data.subcateg));
        }
      } catch (error) {
        console.error("Upload error:", error);
      }
    };

    fetchAllSubCategory();
  }, [dispatch]);
};

export default useGetAllSubCategory;