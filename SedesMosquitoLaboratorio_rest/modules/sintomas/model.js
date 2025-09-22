import { Schema, model } from "mongoose";
const sintomasSchema = new Schema({
//initJSsymptomname
symptomname: {
            type: Schema.Types.String,
            required: true,
            maxlength: 100,
            trim: true,
        },
//endJSsymptomname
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
export default model('Sintomas',sintomasSchema);