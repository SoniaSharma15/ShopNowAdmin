import { signupmodel } from "../models/signupModel.js";

export const signup = async (req, res) => {
  try {
    const { mobile, name, address, latitude, longitude, otp, status } =
      req.body;
    if ((!mobile, !name, !address, !otp, !status)) {
      return res.status(400).json({
        message: "Something is Missing",
        success: false,
      });
    }
    const user = await signupmodel.findOne({
      mobile,
    });
    if (user) {
      return res.status(400).json({
        message: "User Already exists with this Mobile number.",
        success: false,
      });
    }
    await signupmodel.create({
      mobile,
      name,
      address,
      latitude,
      longitude,
      otp,
      status,
    });
    return res
      .status(201)
      .json({ message: "User Created Successfully.", success: true });
  } catch (error) {
    console.log(error);
  }
};

export const login=async(req,res)=>{
  try {
    const{mobile}=req.body;
  if(!mobile) return res.status(404).json({message:"Enter all field",success:false})
  const user=signupmodel.findOne({mobile:mobile})
if(user) return res.status(200).json({message:"Loginned Successfully",success:true}
)
return res.status(404).json({message:"No user exist with this number",success:false})
  } catch (error) {
return res.status(500).json({message:"Internal Server Error",success:false})

  }

}