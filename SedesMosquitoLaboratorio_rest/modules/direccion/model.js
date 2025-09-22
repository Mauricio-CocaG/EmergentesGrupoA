import { Schema, model } from "mongoose";
const direccionSchema = new Schema({
//initJScity
city: {
            type: Schema.Types.String,
            required: true,
            maxlength: 99,
            trim: true,
        },
//endJScity
//initJSneighborhood
neighborhood: {
            type: Schema.Types.String,
            required: true,
            maxlength: 200,
            trim: true,
        },
//endJSneighborhood
//initJSubicacion
ubicacion: {
            type: Schema.Types.Mixed,
        },
//endJSubicacion
//initJSmunicipalityid
municipalityid: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Municipio",
        },
//endJSmunicipalityid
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
export default model('Direccion',direccionSchema);