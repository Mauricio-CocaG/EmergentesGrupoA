import { Schema, model } from "mongoose";
const archivoSchema = new Schema({
    //initJScode
    code: {
        type: Schema.Types.String,
        required: true,
        trim: true,
    },
    //endJScode
    //initJSsymptoms_date
    symptoms_date: {
        type: Schema.Types.Date,
        required: true,
    },
    //endJSsymptoms_date
    //initJSdiscovery_method
    discovery_method: {
        type: Schema.Types.String,
        required: true,
        trim: true,
    },
    //endJSdiscovery_method
    //initJSepidemiologica_week
    epidemiologica_week: {
        type: Schema.Types.String,
        required: true,
        default: "SEMANA 1",
        trim: true,
    },
    //endJSepidemiologica_week
    //initJSuser_id
    user_id: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    //endJSuser_id
    //initJSpatient_id
    patient_id: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Paciente",
    },
    //endJSpatient_id
    //fields
    last_user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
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
export default model('Archivo', archivoSchema);