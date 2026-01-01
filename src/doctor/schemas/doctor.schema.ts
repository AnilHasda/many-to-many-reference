import {Prop,Schema, SchemaFactory} from '@nestjs/mongoose';
import { HydratedDocument, Types } from 'mongoose';

@Schema()
export class Doctor {

    @Prop({required:true})
    name: string;

    @Prop({required:true})
    speciality: string;

    @Prop({required:true})
    email: string;

    @Prop({types:[Types.ObjectId],ref:"Patient",default:[]})
    patients:Types.ObjectId[];
}

export type DoctorDocument = HydratedDocument<Doctor>;
export const DoctorSchema = SchemaFactory.createForClass(Doctor);