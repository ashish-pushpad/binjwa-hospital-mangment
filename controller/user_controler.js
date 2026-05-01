import userScemamodel from "../model/user.model.js";


export const save = async (req, res) => {
  console.log("this is body",req.body);



  try {
    var userExist = await userScemamodel.findOne({email:req.body.email}); 
    if(userExist) return res.status(400).json({"message":"user Exist Already",success:false})
    let userdetails = { ...req.body }
 
    let responce = await userScemamodel.create(userdetails);
    res.status(201).json({ "status": true,"message":"User created successfully" });
  } catch (error) {
    console.log("this is error at fetch ",error.message);
    res.status(500).json({ "status": false,"message":"Internal Server Error" });
  }
}

export const deletedata = async (req, res) => {
  try {
    // console.log(req.body)
    const id = req.params.id;

    if (id) {
      let delete_data = await userScemamodel.findByIdAndDelete(id);
      if (delete_data) {
        res.status(200).json("data deleted successfully")
      }
      else {
        res.status(404).json({message:"User Not found"})
      }
    }
    else {
      res.status(400).json('Id is require To delete')
    }
  }
  catch (error) {
    console.log("this is error on delete data at user",error);
    res.status(500).json(error);
  }
}

export const update = async (req, res) => {
  console.log(req.params);

  const user_data = await userScemamodel.findOne({ _id: req.params.id });
  //  console.log(user_data);
  if (user_data) {

    const isUpdated = await userScemamodel.updateOne({ _id: req.params.id }, { $set: JSON.parse(req.body.content_obj) });
    if (isUpdated) {
      // console.log(responce)
      // console.log(req.body.content_obj)
      res.status(201).json("data update successfully");
    }
    else {
      res.status(500).json("Internal Error  ")
    }
  }
  else {
    res.status(404).json("data not found")
  }


}

export const getDoctor = async (req, res) => {
  try {
    const doctor_data = await userScemamodel.find({ "role": "doctor" }).select("-password -__v");
    if (doctor_data.length != 0) {
      res.status(200).json(doctor_data);
    }
    else {
      res.status(404).json({ "message": "Data not found", "success": false });
    }
  }
  catch (err) {
    console.log("error accure on the fetch in user ",err);
    res.status(500).json({ "message": "Internal Error ", 'success': false });
  }
}


