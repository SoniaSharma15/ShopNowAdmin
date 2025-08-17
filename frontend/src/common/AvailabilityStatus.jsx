import React from 'react'
import { Label } from "@/components/ui/label";

function AvailabilityStatus({status,setStatus}) {
    
  return (
    <>
      <div className="grid gap-3">
              <Label htmlFor="status">Availability Status</Label>
              <div id="status" className="flex flex-col md:flex-row md:gap-4">
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="Available"
                    checked={status === "Available"}
                    onChange={(e) => setStatus(e.target.value)}
                  />
                  Available
                </label>
                <label className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="status"
                    value="Unavailable"
                    checked={status === "Unavailable"}
                    onChange={(e) => setStatus(e.target.value)}
                  />
                  Unavailable
                </label>
                {/*  defaultValue={category?.status || "Available"} */}
              </div>
            </div></>
  )
}

export default AvailabilityStatus