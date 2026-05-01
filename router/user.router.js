import express from 'express';
import * as user from '../controller/user_controler.js';


const router =express.Router();

router.post('/save' , user.save);
router.delete('/delete/:id' , user.deletedata);
router.put('/update/:id', user.update);
router.get('/getdoctors' , user.getDoctor);


export default router;