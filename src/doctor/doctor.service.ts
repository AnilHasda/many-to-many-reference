import { HttpException, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Doctor, DoctorDocument } from './schemas/doctor.schema';
import { Model } from 'mongoose';
import { DoctorDto } from './dto/doctor.dto';

@Injectable()
export class DoctorService {
  constructor(
    @InjectModel(Doctor.name)
    private readonly doctorModel: Model<DoctorDocument>,
  ) {}
  async registration(doctorData: DoctorDto): Promise<Doctor> {
    try {
      return new this.doctorModel(doctorData).save();
    } catch (error) {
      console.log('Error in doctor registration', error);
      throw new HttpException('Internal Server Error', 500);
    }
  }

  async getAllDoctors(): Promise<Doctor[]> {
    try {
      return this.doctorModel.find().populate('patients').exec();
    } catch (error) {
      console.log('Error in fetching all doctors', error);
      throw new HttpException('Internal Server Error', 500);
    }
  }
}
