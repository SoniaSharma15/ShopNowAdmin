import EditCategory from "@/common/EditPage";
import StatusToggle from "@/customDiv/StatusToggle";
import { Button } from "@/components/ui/button";
import { setProduct } from "@/redux/prodSlice";
import { PROD } from "@/utils/constant";
import { deleteHandler } from "@/utils/DeleteHandler";
import { Label } from "@radix-ui/react-label";
import axios from "axios";
import { IndianRupeeIcon, PowerCircle, StoreIcon, Trash2 } from "lucide-react";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useResolvedPath } from "react-router-dom";
import { toast } from "sonner";

function SingleProduct() {
  const { product } = useSelector((store) => store?.products);
  const dispatch = useDispatch();
  const path = useResolvedPath();
  const navigate=useNavigate()
  const fetchSingleProduct = async (prodId) => {
    try {
      const res = await axios.get(`${PROD}/${prodId}`);
      if (res.data.success) {
        dispatch(setProduct(res.data.product));
        toast.success(res?.data?.message);
      }
    } catch (error) {
      console.error("Error:", error);
      toast.error(error?.response?.data?.message);
    }
  };
  useEffect(() => {
    fetchSingleProduct(path.pathname.split("/")[2]);
  }, [dispatch]);

  return (
    <>
      <div className="flex flex-col items-center md:my-2 w-[80%] mx-auto md:w-1/2 p-2 rounded  gap-5 shadow-2xl shadow-primary/55">
        {" "}
        <div className="flex w-full h-50 md:h-80 gap-5 items-center ">
          <img
            src={
              `http://localhost:7000/assets/storage/catpics/${product?.pic}` ||
              "/default.jpg"
            }
            alt={product?.product}
            className="w-full h-full object-cover aspect-video rounded"
          />
        </div>
        <div className="bg-primary/15 p-2 flex flex-col text-xl w-full">
          <h2 className="font-bold text-4xl gap-letter text-center">
            {product?.prodname}
          </h2>
          <div className="m-3 text-center">
            <h2 className="badge badge-primary rounded-4xl mx-2">
              {product?.subcatId?.catId?.catname}
            </h2>
            <h2 className="badge badge-secondary rounded-4xl ">
              {product?.subcatId?.subcatname}
            </h2>
          </div>

          <div className="flex mx-auto w-75">
            <div className="w-1/2 flex flex-col  ">
              <Label className="font-sans font-bold ">Price :</Label>
              <Label className="font-sans font-bold ">Offer Price :</Label>
              <Label className="font-sans font-bold ">Stock :</Label>
              <Label className="font-sans font-bold ">Status :</Label>
            </div>
            <div className="w-1/2">
              <h2 className="flex">
                <IndianRupeeIcon />
                <span className="relative inline-block text-lg ">
                  {product?.price}
                  <span className="absolute left-0 top-1/3 w-full border-t border-red-500 rotate-[15deg] border-1 origin-left "></span>
                </span>
                <span className="mx-3 "> {product?.offerprice}</span>
              </h2>
              <h2 className="flex">
                <IndianRupeeIcon />
                {product?.offerprice}
              </h2>

              <h2 className="flex">
                <StoreIcon />
                <h2>{product?.stock}</h2>
              </h2>
              <h2 className="flex items-center  md:hidden">
                <StatusToggle status={product?.status} />
              </h2>
              <h2 className="hidden md:flex md:items-center ">
                {product?.status}
              </h2>
            </div>
          </div>
          <div className="mx-auto my-2 flex gap-5">
            <EditCategory category={product} />
            <Button
              variant="outline"
              className="hover:bg-red-500 hover:text-white"
              onClick={() => {deleteHandler(product?._id, dispatch, PROD)
                navigate("/products")
              }
              }
            >
              Delete <Trash2 />
            </Button>
          </div>
        </div>
      </div>
    </>
  );
}

export default SingleProduct;
