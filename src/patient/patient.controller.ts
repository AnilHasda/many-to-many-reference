import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { PatientService } from './patient.service';

import { PatientDto } from './dto/patient.dto';

@Controller('patient')
export class PatientController {
  constructor(private readonly patientService: PatientService) {}

  @Post('/register-patient/:doctor_id')
  async registerPatient(@Body() patientData: PatientDto,@Param('doctor_id') doctor_id: string) {
    return this.patientService.registerPatient(patientData,doctor_id);
  }

  @Get('/get-patients')
  async getPatients() {
    return this.patientService.getAllPatients();
  }
}
