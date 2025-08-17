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
import { deleteHandler } from "@/utils/DeleteHandler";
import { Trash2 } from "lucide-react";
import { useRef, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "sonner";

export function Alertpopup({ Id, name, path }) {
  const [activeDialog, setActiveDialog] = useState(null);
  const dispatch = useDispatch();
  const deleteRef=useRef(null);
  const ConfirmClick=async(e)=>{
  e.preventDefault();
    if(deleteRef.current.value===name) {
deleteHandler(Id, dispatch, path);
            setActiveDialog(null);
    }
    else{
      deleteRef.current.value=null
      toast.error("Enter Correct Name")
    }
  }

  return (
    <Dialog open={activeDialog === Id}>
    
        <DialogTrigger asChild onClick={() => setActiveDialog(Id)}>
          <Button variant="outline">
            <Trash2 />
          </Button>
        </DialogTrigger>
        <DialogContent
          className="sm:max-w-[425px] bg-white text-black p-6 rounded-lg shadow-2xl z-50 !opacity-100 !backdrop-blur-md"
          onInteractOutside={() => setActiveDialog(null)}
        > 
          <DialogHeader>
            <DialogTitle>Confirm Delete</DialogTitle>
            <DialogDescription>
              It will{" "}
              <span className="font-semibold text-red-700">
                permanently delete
              </span>{" "}
              your Category{" "}
              <span className="font-semibold text-red-700">{name}</span> . Click
              delete when you&apos;re done.
            </DialogDescription>
          </DialogHeader>
           <form onSubmit={ConfirmClick}>
          <div>
            <Input placeholder={`Write "${name}" here `} type="text" ref={deleteRef} />
          </div>
          <DialogFooter className="my-3">
            <DialogClose asChild onClick={() => setActiveDialog(null)}>
              <Button variant="outline">Cancel</Button>
            </DialogClose>
            <Button className="bg-red-600"
            >
              Delete
            </Button>{" "}
          </DialogFooter>
           </form>
        </DialogContent>
     
    </Dialog>
  );
}
