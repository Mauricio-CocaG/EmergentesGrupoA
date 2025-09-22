import { Schema, model } from "mongoose";
const seguro_del_pacienteSchema = new Schema({
//initJStypeinsured
typeinsured: {
            type: Schema.Types.String,
            maxlength: 61,
            trim: true,
        },
//endJStypeinsured
//initJSinsuredrecord
insuredrecord: {
            type: Schema.Types.String,
            required: true,
            trim: true,
        },
//endJSinsuredrecord
//initJSpatient_id
patient_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Paciente",
        },
//endJSpatient_id
//initJSinsurance_id
insurance_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Seguro_de_salud",
        },
//endJSinsurance_id
//fields
    last_user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
},{
    timestamps: true, //createdAt updatedAt automatic
    methods: {
        //solo para el documento
    },
    statics: {
        //para todo el modelo
    },
    query: {
        //para odenar o hacer consultas especiales
    }
});
export default model('Seguro_del_paciente',seguro_del_pacienteSchema);