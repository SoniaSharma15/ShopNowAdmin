import React from "react";
import { useSelector } from "react-redux";
import { SUBCATE } from "@/utils/constant";
import EditCategory from "../../common/EditPage";
import StatusToggle from "@/customDiv/StatusToggle";
import { useResolvedPath } from "react-router-dom";
import { Alertpopup } from "@/common/Alertpopup";
function AllSubCategory() {
  const { allSubCategory } = useSelector((store) => store.subcategory);
  const path = useResolvedPath();
  var onlyFour;
  if (path.pathname == "/allsubcategory") {
    onlyFour = Array.isArray(allSubCategory) && [...allSubCategory];
  } else {
    onlyFour = Array.isArray(allSubCategory) ? [...allSubCategory].slice(0, 4) : [];
  }
  return (
    <>
      <h2 className="p-2 m-2 font-semibold text-xl">Some Sub Category </h2>

      {allSubCategory?.length != 0 ? (
      <div
            className={`grid grid-cols-2 ${
              path.pathname == "/allsubcategory"
                ? "lg:grid-cols-3"
                : "lg:grid-cols-4"
            }  md:grid-cols-3 gap-4 md:p-5 mx-2.5 my-2`}
          >
          {Array.isArray(onlyFour) &&
            onlyFour?.map((subcategory, index) => (
               <div key={index} className="flex flex-col rounded shadow-md shadow-gray-500 w-44 sm:w-full">
                <div className="h-40 md:h-50">
                  <img
                    src={
                      `http://localhost:7000/assets/storage/catpics/${subcategory.pic}` ||
                      "/default.jpg"
                    }
                    alt={subcategory.subcatname}
                    className="w-full  object-cover h-full"
                  />
                </div>
                <div className="flex flex-col p-1 md:gap-5 md:p-2">
                  <div className="flex justify-between sm:px-3 flex-wrap my-1">
                    {" "}
                    <h2 className="font-bold ">{subcategory.subcatname}</h2>
                    <h2 className="badge badge-secondary rounded-4xl ">
                      {subcategory.catId?.catname}
                    </h2>
                  </div>
                </div>
                <div className="flex  flex-wrap items-center gap-5 justify-end  md:mx-5 mb-2">
                  <h2>
                    {" "}
                    <StatusToggle status={subcategory.status} />
                  </h2>
                  <EditCategory category={subcategory}></EditCategory>
                   <Alertpopup Id={subcategory._id} name={subcategory.subcatname} path={SUBCATE}  />
                  {/* <Button variant="outline">View</Button> */}
                </div>
              </div>
            ))}
        </div>
      ) : (
        <h1 className="font-bold text-2xl text-gray-600 px-2 md:px-5">
          No Sub Category is available
        </h1>
      )}
    </>
  );
}

export default AllSubCategory;
