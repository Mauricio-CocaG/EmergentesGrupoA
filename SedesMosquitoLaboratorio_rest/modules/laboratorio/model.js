import { Schema, model } from "mongoose";
const laboratorioSchema = new Schema({
//initJSname
name: {
            type: Schema.Types.String,
            required: true,
            maxlength: 100,
            trim: true,
        },
//endJSname
//initJScode_conalab
code_conalab: {
            type: Schema.Types.String,
            required: true,
            maxlength: 7,
            trim: true,
        },
//endJScode_conalab
//initJStype
type: {
            type: Schema.Types.String,
            required: true,
            maxlength: 20,
            lowercase: true,
            trim: true,
        },
//endJStype
//initJSlevel
level: {
            type: Schema.Types.String,
            required: true,
            maxlength: 1,
            uppercase: true,
            trim: true,
        },
//endJSlevel
//initJSmunicipalityid
municipalityid: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Municipio",
        },
//endJSmunicipalityid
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
export default model('laboratorio',laboratorioSchema);