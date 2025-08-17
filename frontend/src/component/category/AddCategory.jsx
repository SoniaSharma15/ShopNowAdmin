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
import axios from "axios";
import { CATE } from "@/utils/constant";
import { useDispatch } from "react-redux";
import { setAllCategory } from "@/redux/catSlice";
import { toast } from "sonner";
import AvailabilityStatus from "@/common/AvailabilityStatus";

function AddCategory() {
  const catPicRef = useRef(null);
  const catNameRef = useRef(null);
  const [status, setStatus] = useState("Available");
  const dispatch = useDispatch();
  const [open, setOpen] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();

    const fileInput = catPicRef.current;
    const selectedFile = fileInput?.files?.[0] || null;

    // Create FormData
    const formData = new FormData();
    formData.append("catpic", selectedFile);
    formData.append("catname", catNameRef.current?.value || "");
    formData.append('status', status);

    try {
      const res = await axios.post(`${CATE}/post`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      if (res.data.success) {
        toast.success(res.data.message);
        setOpen(false);
        const updated = await axios.get(`${CATE}/allget`);
        dispatch(setAllCategory(updated.data.categ));
      }
    } catch (error) {
      console.log(error)
      toast.error(error.response?.data?.message);
    }
  };

  return (
    <Dialog open={open}>
      <DialogTrigger asChild onClick={() => setOpen(true)}>
        <div className="shadow-md shadow-gray-500 rounded w-50 p-5 text-center font-semibold flex gap-5 m-4 hover:cursor-pointer items-center">
          <span>Add Category</span>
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
          <DialogTitle>Add Category</DialogTitle>
          <DialogDescription>
            Add new Categories for your shop here. Click save when you're done.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="grid gap-4">
            <div className="grid gap-3">
              <Label htmlFor="pic">Category Picture</Label>
              <Input id="pic" name="catpic" type="file" ref={catPicRef} />
            </div>
            <div className="grid gap-3">
              <Label htmlFor="catname">Category Name</Label>
              <Input id="catname" name="catname" ref={catNameRef} />
            </div>
          <AvailabilityStatus status={status} setStatus={setStatus}/>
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
  );
}

export default AddCategory;
