
import { HttpException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Patient, PatientDocument } from './schemas/patient.schema';
import { Model, Types } from 'mongoose';
import { PatientDto } from './dto/patient.dto';
import { Doctor, DoctorDocument } from '../doctor/schemas/doctor.schema';


@Injectable()
export class PatientService {
    constructor(
        @InjectModel(Patient.name)private readonly patientService:Model<PatientDocument>,
        @InjectModel(Doctor.name) private readonly doctorService:Model<DoctorDocument>
    ){};
    async registerPatient(patientData:PatientDto,doctor_id:string):Promise<PatientDocument>{
        try{
        const newData = new this.patientService(patientData);
        newData.doctors.push(new Types.ObjectId(doctor_id));
        const newPatient=await newData.save();
         await this.doctorService.findByIdAndUpdate(doctor_id,{$push:{patients:newPatient._id}}).exec();
        return newPatient;
        }catch(error){
            console.log(error);
            throw new HttpException('Error registering patient',500);
        }
    }
    async getAllPatients():Promise<Patient[]>{
        return this.patientService.find().populate('doctors').exec();
    }
    
}
