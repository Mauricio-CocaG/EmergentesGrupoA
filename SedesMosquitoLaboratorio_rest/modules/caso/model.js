import { Schema, model } from "mongoose";
const casoSchema = new Schema({
//initJScasetype
casetype: {
            type: Schema.Types.String,
            required: true,
            maxlength: 14,
            trim: true,
        },
//endJScasetype
//initJSmethod
method: {
            type: Schema.Types.String,
            required: true,
            maxlength: 30,
            trim: true,
        },
//endJSmethod
//initJSdisease_id
disease_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Enfermedad",
        },
//endJSdisease_id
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
export default model('Caso',casoSchema);