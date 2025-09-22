import { Schema, model } from "mongoose";
const hospitalizacionSchema = new Schema({
//initJSentrydate
entrydate: {
            type: Schema.Types.Date,
            required: true,
        },
//endJSentrydate
//initJStype
type: {
            type: Schema.Types.String,
            required: true,
            default: "Hospitalizacion general",
            trim: true,
        },
//endJStype
//initJShospitalname
hospitalname: {
            type: Schema.Types.String,
            required: true,
            maxlength: 100,
            trim: true,
        },
//endJShospitalname
//initJSpatientid
patientid: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Paciente",
        },
//endJSpatientid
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
export default model('Hospitalizacion',hospitalizacionSchema);