import { Schema, model } from "mongoose";
const alta_hospitalitariaSchema = new Schema({
//initJSdischargetype
dischargetype: {
            type: Schema.Types.String,
            required: true,
            trim: true,
        },
//endJSdischargetype
//initJSdischargedate
dischargedate: {
            type: Schema.Types.Date,
            required: true,
        },
//endJSdischargedate
//initJShospitalized_id
hospitalized_id: {
            type: Schema.Types.ObjectId,
            required: true,
            ref: "Hospitalizacion",
        },
//endJShospitalized_id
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
export default model('Alta_hospitalitaria',alta_hospitalitariaSchema);