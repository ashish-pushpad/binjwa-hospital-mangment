import express from "express"; 

import * as appintment from "../controller/appointment.controller.js";

const router = express.Router();


router.post('/save', appintment.save);
router.get('/fetch', appintment.fetchAll);
router.get('/fetch/:id', appintment.fetchOne);
router.delete('/delete/:id', appintment.deletedata);
router.put('/update/:id', appintment.update);
router.get('/getpatientsbydoctor/:doc_id', appintment.fetchByDocId);
router.get('/getappointmentsbypatient/:patient_id', appintment.fetchByPatientId);

export default router;