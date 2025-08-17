import { setAllCategory } from "@/redux/catSlice";
import { setAllProducts, setProduct } from "@/redux/prodSlice";
import { setAllSubCategory } from "@/redux/subCatSlice";
import axios from "axios";
import { toast } from "sonner";

export const updateHandler = async (id, dispatch, formData, path) => {
  try {
    const res = await axios.put(`${path}/${id}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    if (!res.data.success) {
      toast.error(res.data.message);
      return;
    }

    toast.success(res.data.message);

    const type = path.split("/")[5];
     // "category", "subcategory", or "products"
      const updated = await axios.get(`${path}/allget`);
    switch (type) {
      case "category": {
  
        dispatch(setAllCategory(updated.data.categ));
        break;
      }

      case "subcategory": {
        dispatch(setAllSubCategory(updated.data.subcateg));
        break;
      }

      case "products": {
        dispatch(setAllProducts(updated.data.products));

        const updatedSingle = await axios.get(`${path}/${id}`);
        if (updatedSingle.data.success) {
          dispatch(setProduct(updatedSingle.data.product));
        } else {
          toast.error(updatedSingle.data.message || "Failed to fetch updated product");
        }
        break;
      }

      default:
        toast.error("Unknown update type");
    }
  } catch (error) {
    console.error(error);
    toast.error(error?.response?.data?.message || "Update failed");
  }
};