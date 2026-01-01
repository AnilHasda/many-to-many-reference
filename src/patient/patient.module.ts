import { Module } from '@nestjs/common';
import { PatientController } from './patient.controller';
import { PatientService } from './patient.service';
import { MongooseModule } from '@nestjs/mongoose';
import { Patient, PatientSchema } from './schemas/patient.schema';
import { Doctor, DoctorSchema } from 'src/doctor/schemas/doctor.schema';

@Module({
  imports:[MongooseModule.forFeature([
    {name:Patient.name,schema:PatientSchema},
    {name:Doctor.name,schema:DoctorSchema}
  ])],
  controllers: [PatientController],
  providers: [PatientService]
})
export class PatientModule {}
