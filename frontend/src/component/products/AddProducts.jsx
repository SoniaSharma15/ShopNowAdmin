import React, { useRef, useState } from "react";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import { PROD } from "@/utils/constant";
import { setAllProducts } from "@/redux/prodSlice";
import { toast } from "sonner";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import AvailabilityStatus from "@/common/AvailabilityStatus";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
function AddProducts() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const prodNameRef = useRef();
  const picRef = useRef();
  const subCatRef = useRef();
  const offerPriceRef = useRef();
  const priceRef = useRef();
  const stockRef = useRef();
  const [status, setStatus] = useState("Available");
  const [catName, setCatName] = useState("");
  const [subcatName, setSubCatName] = useState("");

  const { allCategory } = useSelector((store) => store.category);
  const { allSubCategory } = useSelector((store) => store.subcategory);
  const handleSubmit = async (e) => {
    e.preventDefault();
    const fileInput = picRef.current;
    const selectedFile = fileInput?.files?.[0] || null;
    const formData = new FormData();

    formData.append("prodname", prodNameRef.current.value);
    formData.append("pic", selectedFile); // File input
    formData.append("subcatname", subcatName);
    formData.append("offerprice", offerPriceRef.current?.value);
    formData.append("price", priceRef.current?.value);
    formData.append("stock", stockRef.current?.value);
    formData.append("status", status);
    try {
      const res = await axios.post(`${PROD}/post`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setOpen(false);
        const updated = await axios.get(`${PROD}/allget`);
        dispatch(setAllProducts(updated.data.products));
      }
    } catch (error) {
      toast.error(error.response.data.message);
    }
  };

  const filteredSubCategory=allSubCategory.filter((subcateg)=>subcateg?.catId?.catname?.toLowerCase() === catName.toLowerCase())

  return (
    <Dialog open={open}>
      <DialogTrigger asChild onClick={() => setOpen(true)}>
        <div className="shadow-md shadow-gray-500 rounded w-50 p-5 text-center font-semibold flex gap-5 m-4 hover:cursor-pointer items-center">
          <span>Add Product</span>
          <span>
            <Plus />
          </span>
        </div>
      </DialogTrigger>
      <DialogContent
        className="sm:max-w-[425px] bg-white text-black p-6 rounded-lg shadow-2xl z-50 !opacity-100 !backdrop-blur-md"
        onInteractOutside={() => setOpen(false)}
      >
        <DialogHeader>
          <DialogTitle>Add Product</DialogTitle>
          <DialogDescription>
            Add Product for your shop here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2 gap-4">
            <div className="grid gap-3">
              <Label htmlFor="prodname">Product Name</Label>
              <Input id="prodname" name="prodname" ref={prodNameRef} placeholder="e.g. ASUS"/>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="pic">Product Picture</Label>
              <Input id="pic" name="pic" type="file" ref={picRef} />
            </div>

            <div className="grid gap-3 ">
              <Label>Category</Label>
              <Select onValueChange={(value) => setCatName(value) }>
                <SelectTrigger>
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="sm:max-w-[425px] !bg-white-500 text-black rounded-lg shadow-2xl !z-999 !opacity-100 !backdrop-blur-md ">
                  {allCategory.length === 0 ? (
                    <h1>No Category Available</h1>
                  ) : (
                    allCategory.map((categ) => (
                      <SelectItem
                        key={categ.catname}
                        value={categ.catname}
                        className="border-b-2 border-primary/35"
                      >
                        {categ.catname}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3 ">
              <Label>Sub Category</Label>
              <Select onValueChange={(value) => setSubCatName(value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Sub Category"/>
                </SelectTrigger>
                <SelectContent className="sm:max-w-[425px] !bg-white-500 text-black rounded-lg shadow-2xl !z-999 !opacity-100 !backdrop-blur-md ">
                  {filteredSubCategory?.length == 0 ? (
                    <h1>Select Available Category</h1>
                  ) : (
                    filteredSubCategory.map((subcateg) => (
                      <SelectItem
                        key={subcateg.subcatname}
                        value={subcateg.subcatname}
                        className="border-b-2 border-primary/35"
                      >
                        {subcateg.subcatname}
                      </SelectItem>
                    ))
                  )}
                </SelectContent>
              </Select>
            </div>

            <div className="grid gap-3">
              <Label htmlFor="offerprice">Offer Price</Label>
              <Input id="offerprice" name="offerprice" ref={offerPriceRef}  placeholder="e.g. 500"/>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="price">Price</Label>
              <Input id="price" name="price" ref={priceRef} placeholder="e.g. 700"/>
            </div>
            <div className="grid gap-3">
              <Label htmlFor="stock">Stock</Label>
              <Input id="stock" name="stock" ref={stockRef} placeholder="e.g. 30"/>
            </div>
            <div className="grid gap-3">
              <AvailabilityStatus status={status} setStatus={setStatus} placeholder="Available"/>
            </div>
          </div>
          <DialogFooter>
            <DialogClose asChild onClick={() => setOpen(false)}>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button type="submit">Save changes</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default AddProducts;
