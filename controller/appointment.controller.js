import Appointment from "../Model/appoitment.model.js";


export const save = async (req, res) => {
 
    const { date, time, doc_id, patient_id } = req.body;

    if (!date || !time || !doc_id || !patient_id ) {
        res.status(400).json({ "message": "All Credentials Are Require", "success": false });
        return
    }

    try {

        const appointment_data = {
            date,
            time,
            doc_id,
            patient_id,
        }


        const isSave = await Appointment.create(appointment_data);

        res.status(201).json({ 'message': 'Date insert successfully' });

    }
    catch (e) {
        console.log(e);
        res.status(500).json({ 'message': 'something is wrong in the server controller' })
    }
}

export const fetchAll = async (req, res) => {
 
    try {
        const fetch_data = await Appointment.find({}).populate('doc_id', 'name').populate('patient_id', 'name');
        if (fetch_data.length != 0) {
            res.status(200).json(fetch_data);
        }
        else {
            res.status(404).json({ "message": "data not found" });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ "message": "Internal Error" });
    }
}

export const fetchOne = async (req, res) => {
    const { id } = req.params;
    try {
        const fetch_data = await Appointment.findOne({ _id: id });
        if (fetch_data) {
            res.status(200).json(fetch_data);
        }
        else {
            res.status(404).json({ "message": "data not found" });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ "message": "Internal Error" });
    }
}

export const deletedata = async (req, res) => {
    const { id } = req.params;
    try {
        const delete_data = await Appointment.deleteOne({ _id: id });
        if (delete_data) {
            res.status(200).json("data deleted successfully")
        }
        else {
            res.status(500).json("server Error")
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
}

export const update = async (req, res) => {
    const { id } = req.params;
    const data =JSON.parse(req.body.update_data);

    try {
        const update_data = await Appointment.updateOne({ _id: id }, { $set: data});
        if (update_data) {
            res.status(200).json("data updated successfully")
        }
        else {
            res.status(500).json("server Error")
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json(error);
    }
}


export const fetchByDocId = async (req, res) => {
    const { doc_id } = req.params;
    try {
        const fetch_data = await Appointment.find({ doc_id: doc_id }).populate('doc_id', 'name').populate('patient_id', 'name');
        if (fetch_data.length != 0) {
            res.status(200).json(fetch_data);
        }
        else {
            res.status(404).json({ "message": "data not found" });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ "message": "Internal Error" });
    }
}
    
export const fetchByPatientId = async (req, res) => {
    const { patient_id } = req.params;
    try {
        const fetch_data = await Appointment.find({ patient_id: patient_id }).populate('doc_id', 'name').populate('patient_id', 'name');
        if (fetch_data.length != 0) {
            res.status(200).json(fetch_data);
        }
        else {
            res.status(404).json({ "message": "data not found" });
        }
    }
    catch (error) {
        console.log(error);
        res.status(500).json({ "message": "Internal Error" });
    }
}