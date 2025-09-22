import { Schema, model } from "mongoose";
const datos_de_embarazoSchema = new Schema({
//initJSlastmenstruationdate
lastmenstruationdate: {
            type: Schema.Types.Date,
            required: true,
        },
//endJSlastmenstruationdate
//initJSchildbirthdate
childbirthdate: {
            type: Schema.Types.Date,
        },
//endJSchildbirthdate
//initJSdisease
disease: {
            type: Schema.Types.String,
            required: true,
            maxlength: 200,
            default: "Sin enfermedades",
            trim: true,
        },
//endJSdisease
//initJSpatient_id
patient_id: {
            type: Schema.Types.ObjectId,
            ref: "Paciente",
        },
//endJSpatient_id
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
export default model('Datos_de_embarazo',datos_de_embarazoSchema);