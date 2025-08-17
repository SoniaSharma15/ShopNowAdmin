import React from "react";
import { Button } from "@/components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { deleteHandler } from "@/utils/DeleteHandler";
import { PROD } from "@/utils/constant";
import EditCategory from "../../common/EditPage";
import { Eye, Trash2 } from "lucide-react";
import StatusToggle from "@/customDiv/StatusToggle";
import { useNavigate } from "react-router-dom";

function AllProducts() {
  const dispatch = useDispatch();
  const { allProducts = [] } = useSelector((store) => store.products);
  const navigate = useNavigate();

  return (
    <>
      <h2 className="p-2 m-2 font-semibold text-xl">Some Products </h2>
      {allProducts?.length != 0 ? (
        <div className="grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 gap-4 md:p-5 mx-2.5  my-2">
        {Array.isArray(allProducts) &&
            allProducts?.map((product, index) => (
              <div
                className="flex flex-col  rounded shadow-md shadow-gray-500  w-44 sm:w-full"
                key={index}
              >
                <div className="h-40 md:h-50">
                  <img
                    src={
                      `http://localhost:7000/assets/storage/catpics/${product.pic}` ||
                      "/default.jpg"
                    }
                    alt={product.product}
                    className="w-full  object-cover h-full"
                  />
                </div>
                <div className="flex flex-col my-2 px-2 md:gap-2">
                  <div className="flex flex-wrap justify-start px-2 gap-3">
                    <h2 className="badge badge-primary rounded-4xl ">
                      {product.subcatId?.catId?.catname}
                    </h2>
                    <h2 className="badge badge-secondary rounded-4xl ">
                      {product.subcatId?.subcatname}
                    </h2>
                  </div>
                  <h2 className="mx-2 font-semibold">{product.prodname}</h2>
                </div>
                <div className="flex flex-wrap items-center gap-4 md:gap-5 justify-end px-2 mb-2">
                  <Eye
                    className="hover:cursor-pointer"
                    onClick={() => navigate(`${product._id}`)}
                  />
                  <h2>
                    <StatusToggle status={product.status} />
                  </h2>
                  <EditCategory category={product}></EditCategory>
                  <Button
                    variant="ghost"
                    className="hidden md:flex"
                    onClick={() => deleteHandler(product._id, dispatch, PROD)}
                  >
                    <Trash2 />
                  </Button>
                  <Button
                   className="flex md:hidden"
                    variant="ghost"
                    onClick={() => deleteHandler(product._id, dispatch, PROD)}
                  >
                    Delete
                  </Button>
                </div>
              </div>
            ))}
        </div>
      ) : (
        <h1 className="font-bold text-2xl text-gray-600 px-2 md:px-5">
          No Product is available
        </h1>
      )}
    </>
  );
}

export default AllProducts;
