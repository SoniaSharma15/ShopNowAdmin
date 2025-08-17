import multer from "multer";

const myfilter=(req,file,cb)=>{
    //callback function-AFTER COMPLETION OF ONE FUNCTION ,another function run is called as callback function

    //mimetype- predefined function used to determine the type of file
    //  example-image/jpg ,application/pdf or application/doc
    const ext=file.mimetype.split("/")[1];
     if (ext==="jpg" || ext==="jpeg" || ext==="png") cb(null,true) 
      //first parameter is for error message and second parameter to allow multer to proceed further
        else{
    cb("Select appropriate Image type",false)}
}
const catstorage=multer.diskStorage({
  //providing destination storage where we store uploaded file
    destination:(req,file,cb)=>{
        cb(null,"./assets/storage/catpics")
    },
    //changing the filename - to avoid any name collision
    filename:(req,file,cb)=>{
    const ex=file.mimetype.split("/")[1];
    cb(null,"catpic_"+Date.now()+"."+ex); //in second param - directly providing work
    //Date.now give current time
    }
})

export const uploadcat=multer({   
    storage:catstorage, //storage
    fileFilter:myfilter  //filter
})
