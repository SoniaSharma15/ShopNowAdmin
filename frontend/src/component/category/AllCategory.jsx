import React from "react";

import { useSelector } from "react-redux";
import { useResolvedPath } from "react-router-dom";

import EditCategory from "../../common/EditPage";
import StatusToggle from "@/customDiv/StatusToggle";
import { Alertpopup } from "@/common/Alertpopup";
import { CATE } from "@/utils/constant";


function AllCategory() {
  const { allCategory } = useSelector((store) => store.category);
  const path = useResolvedPath();
  var onlyFour;
  if (path.pathname == "/allcategory") {
    onlyFour = Array.isArray(allCategory) && [...allCategory];
  } else {
    onlyFour = Array.isArray(allCategory) ? [...allCategory].slice(0, 4) : [];
  }
  return (
    <>
      <h2 className="p-2 mx-2 font-semibold text-xl">Some Category </h2>
      {allCategory?.length != 0 ? (
        <div
          className={`grid grid-cols-2 ${
            path.pathname == "/allcategory"
              ? "lg:grid-cols-3"
              : "lg:grid-cols-4"
          }  md:grid-cols-3 gap-4 md:p-5 mx-2.5 my-2`}
        >
          {Array.isArray(onlyFour) &&
            onlyFour.map((category, index) => (
              <div
                key={index}
                className="flex flex-col rounded shadow-md shadow-gray-500 w-44 sm:w-full"
              >
                <div className="h-40 md:h-50">
                  <img
                    src={
                      `http://localhost:7000/assets/storage/catpics/${category.catpic}` ||
                      "/default.jpg"
                    }
                    alt={category.catname}
                    className="w-full  object-cover h-full"
                  />
                </div>
                <div className="flex flex-col my-1 px-2 ">
                  <h2 className="font-semibold">{category.catname}</h2>
                </div>
                <div className="flex  flex-wrap items-center gap-5 justify-end  md:mx-5 mb-2">
                  <h2>
                    {" "}
                    <StatusToggle status={category.status} />
                  </h2>
                  <EditCategory category={category}></EditCategory>
                  <Alertpopup Id={category._id} name={category.catname} path={CATE}  />
                </div>
              </div>
            ))}
        </div>
      ) : (
        <h1 className="font-bold text-2xl text-gray-600 px-2 md:px-5">
          No Category is available
        </h1>
      )}
    </>
  );
}

export default AllCategory;
