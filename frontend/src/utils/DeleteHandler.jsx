import { setAllCategory } from "@/redux/catSlice";
import { setAllProducts } from "@/redux/prodSlice";
import { setAllSubCategory } from "@/redux/subCatSlice";
import axios from "axios";
import { toast } from "sonner";
export const deleteHandler = async (id, dispatch, path) => {
console.log(path+"/allget")
  try {
    const res = await axios.delete(`${path}/delete/${id}`);
    if (res.data.success) {
      toast.success(res.data.message);
      const updated = await axios.get(`${path}/allget`);
      if (
        path.split("/")[5] === "category" 
      )
        dispatch(setAllCategory(updated?.data?.categ));
      else if (
        path.split("/")[5] === "subcategory"
      ) {
        dispatch(setAllSubCategory(updated?.data?.subcateg));
      } else {
        dispatch(setAllProducts(updated?.data?.products));
      }
    } else {
      toast.error(res.data.message);
      console.log(res)
    }
  } catch (error) {
    console.log(error)
    toast.error(error.response?.data?.message);
  }
};
