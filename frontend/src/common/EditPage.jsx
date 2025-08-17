import React, { useRef, useState } from "react";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useDispatch } from "react-redux";
import { useResolvedPath } from "react-router-dom";
import { updateHandler } from "@/utils/UpdateHandler";
import { CATE, PROD, SUBCATE } from "@/utils/constant";
import { Edit3 } from "lucide-react";
import { toast } from "sonner";

function EditCategory({ category }) {
  const dispatch = useDispatch();
  const [activeDialog, setActiveDialog] = useState(null);

  const catPicRef = useRef(null);
  const catNameRef = useRef(null);
  const statusRef = useRef(null);
  const subcatNameRef = useRef(null);
  const prodnameRef = useRef(null);
  const priceRef = useRef(null);
  const offerpriceRef = useRef(null);
  const stockRef = useRef(null);

  const path = useResolvedPath();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const fileInput = catPicRef.current;
    const selectedFile = fileInput?.files?.[0] || null;

    const formData = new FormData();
    if (selectedFile) {
      formData.append("catpic", selectedFile);
    }
    formData.append("status", statusRef.current?.value || "");
    try {
      if (
        path.pathname === "/subcategory" ||
        path.pathname === "/allsubcategory"
      ) {
        formData.append("subcatname", subcatNameRef.current?.value || "");
        formData.append("catname", catNameRef.current?.value || "");
        await updateHandler(category?._id, dispatch, formData, SUBCATE);
      } else if (
        path.pathname === "/category" ||
        path.pathname === "/allcategory"
      ) {
        formData.append("catname", catNameRef.current?.value || "");
        await updateHandler(category?._id, dispatch, formData, CATE);
      } else if (
        path.pathname === "/products" ||
        path.pathname.split("/")[1] === "products"
      ) {
        formData.append("prodname", prodnameRef.current?.value || "");
        formData.append("price", priceRef.current?.value || "");
        formData.append("offerprice", offerpriceRef.current?.value || "");
        formData.append("stock", stockRef.current?.value || "");
        formData.append("subcatname", subcatNameRef.current?.value || "");
        await updateHandler(category?._id, dispatch, formData, PROD);
      }
      setActiveDialog(null);
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  return (
    <>
      {/* Edit Dialog Start */}
      <Dialog open={activeDialog === category?._id}>
        <DialogTrigger asChild>
          <Button onClick={() => setActiveDialog(category?._id)}>
            <Edit3 />
          </Button>
        </DialogTrigger>

        <DialogContent
          className="sm:max-w-[425px] bg-white text-black p-6 rounded-lg shadow-2xl z-50 !opacity-100 !backdrop-blur-md"
          onInteractOutside={() => setActiveDialog(null)}
        >
          <DialogHeader>
            <DialogTitle>Edit Category</DialogTitle>
            <DialogDescription>
              Edit details for your shop here. Click save when you're done.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit}>
            {/* Category Picture */}
            <div className="grid gap-3 mb-3">
              <Label htmlFor="pic">Category Picture</Label>
              <Input id="pic" name="catpic" type="file" ref={catPicRef} />
              <small className="text-xs">
                If no image selected, previous image will be used
              </small>
            </div>
            <div
              className={`grid ${
                (path.pathname === "/products" ||
                  path.pathname.split("/")[1] === "products") &&
                "grid-cols-2"
              } gap-4`}
            >
              {/* Subcategory Name */}
              {(path.pathname === "/category" ||
                path.pathname === "/subcategory" ||
                path.pathname === "/allsubcategory" ||
                path.pathname === "/allcategory") && (
                <div className="grid gap-3">
                  <Label htmlFor="catname">Category Name</Label>
                  <Input
                    id="catname"
                    name="catname"
                    defaultValue={
                      path.pathname === "/subcategory" ||
                      path.pathname === "/allsubcategory"
                        ? category?.catId?.catname
                        : category?.catname || ""
                    }
                    ref={catNameRef}
                  />
                </div>
              )}

              {/* Subcategory Name */}
              {(path.pathname === "/subcategory" ||
                path.pathname === "/allsubcategory" ||
                path.pathname === "/products" ||
                path.pathname.split("/")[1] === "products") && (
                <>
                  <div className="grid gap-3">
                    <Label htmlFor="subcatname">Subcategory Name</Label>
                    <Input
                      id="subcatname"
                      name="subcatname"
                      defaultValue={
                        category?.subcatname ||
                        category?.subcatId?.subcatname ||
                        ""
                      }
                      ref={subcatNameRef}
                    />
                  </div>
                </>
              )}

              {/* Product Fields */}
              {(path.pathname === "/products" ||
                path.pathname.split("/")[1] === "products") && (
                <>
                  <div className="grid gap-3">
                    <Label htmlFor="prodname">Product Name</Label>
                    <Input
                      id="prodname"
                      name="prodname"
                      defaultValue={category?.prodname || ""}
                      ref={prodnameRef}
                    />
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor="price">Price</Label>
                    <Input
                      id="price"
                      name="price"
                      type="number"
                      defaultValue={category?.price || ""}
                      ref={priceRef}
                    />
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor="offerprice">Offer Price</Label>
                    <Input
                      id="offerprice"
                      name="offerprice"
                      type="number"
                      defaultValue={category?.offerprice || ""}
                      ref={offerpriceRef}
                    />
                  </div>

                  <div className="grid gap-3">
                    <Label htmlFor="stock">Stock</Label>
                    <Input
                      id="stock"
                      name="stock"
                      type="number"
                      defaultValue={category?.stock || ""}
                      ref={stockRef}
                    />
                  </div>
                </>
              )}

              {/* Status */}
              <div className="grid gap-3 ">
                <Label htmlFor="status">Availability Status</Label>
                <Input
                  id="status"
                  name="status"
                  defaultValue={category?.status || "Available"}
                  ref={statusRef}
                />
              </div>
            </div>

            <DialogFooter className="my-3">
              <DialogClose asChild onClick={() => setActiveDialog(null)}>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
      {/* Edit Dialog End */}
    </>
  );
}

export default EditCategory;
