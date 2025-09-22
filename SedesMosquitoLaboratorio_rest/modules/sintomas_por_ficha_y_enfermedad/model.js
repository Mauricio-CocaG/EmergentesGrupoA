import { Schema, model } from "mongoose";
const sintomas_por_ficha_y_enfermedadSchema = new Schema({
//initJSsymptompresent
symptompresent: {
            type: Schema.Types.String,
            required: true,
            maxlength: 50,
            trim: true,
        },
//endJSsymptompresent
//initJSdisease_id
disease_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Enfermedad",
        },
//endJSdisease_id
//initJSsymptom_id
symptom_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Sintomas",
        },
//endJSsymptom_id
//initJSfile_id
file_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Archivo",
        },
//endJSfile_id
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
export default model('Sintomas_por_ficha_y_enfermedad',sintomas_por_ficha_y_enfermedadSchema);