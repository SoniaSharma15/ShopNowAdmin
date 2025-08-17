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
import { useDispatch, useSelector } from "react-redux";
import { SUBCATE } from "@/utils/constant";
import { setAllSubCategory } from "@/redux/subCatSlice";
import { toast } from "sonner";
import axios from "axios";
import AvailabilityStatus from "@/common/AvailabilityStatus";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

function AddSubCategory() {
  const picRef = useRef(null);
  const subcatNameRef = useRef(null);
  const [catName, setCatName] = useState("");
  const [status, setStatus] = useState("Available");
  const [open, setOpen] = useState(false);

  const dispatch = useDispatch();
  const { allCategory } = useSelector((store) => store.category);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const selectedFile = picRef.current?.files?.[0] || null;

    const formData = new FormData();
    formData.append("pic", selectedFile);
    formData.append("catname", catName || "");
    formData.append("subcatname", subcatNameRef.current?.value || "");
    formData.append("status", status);

    try {
      const res = await axios.post(`${SUBCATE}/post`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setOpen(false);
        const updated = await axios.get(`${SUBCATE}/allget`);
        dispatch(setAllSubCategory(updated.data.subcateg));
      }
    } catch (error) {
      toast.error(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <>
      <Dialog open={open}>
        <DialogTrigger asChild onClick={() => setOpen(true)}>
          <div className="shadow-md shadow-gray-500 rounded w-50 p-5 text-center font-semibold flex gap-5 m-4 items-center hover:cursor-pointer">
            <span>Add Sub Category</span>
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
            <DialogTitle>Add Sub Category</DialogTitle>
            <DialogDescription>
              Add Sub Categories for your shop here. Click save when you're
              done.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleSubmit}>
            <div className="grid gap-4">
              <div className="grid gap-3 ">
                <Label>Category</Label>
             <Select onValueChange={(value) => setCatName(value)}  >
                  <SelectTrigger >
                    <SelectValue  placeholder="Select Category" />
                  </SelectTrigger>
                  <SelectContent className="sm:max-w-[425px] !bg-white-500 text-black rounded-lg shadow-2xl !z-999 !opacity-100 !backdrop-blur-md " >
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
              <div className="grid gap-3">
                <Label htmlFor="pic">Sub Category Picture</Label>
                <Input id="pic" name="pic" type="file" ref={picRef} />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="subcatname">Sub Category Name</Label>
                <Input id="subcatname" name="subcatname" ref={subcatNameRef} />
              </div>
              <div className="grid gap-3">
                <AvailabilityStatus status={status} setStatus={setStatus} />
              </div>
            </div>
            <DialogFooter className="my-3">
              <DialogClose asChild onClick={() => setOpen(false)}>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button type="submit">Save changes</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}

export default AddSubCategory;