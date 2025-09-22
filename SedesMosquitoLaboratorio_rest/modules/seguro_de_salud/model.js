import { Schema, model } from "mongoose";
const seguro_de_saludSchema = new Schema({
//initJSname
name: {
            type: Schema.Types.String,
            required: true,
            maxlength: 100,
            trim: true,
        },
//endJSname
//initJStransmitter
transmitter: {
            type: Schema.Types.String,
            required: true,
            maxlength: 100,
            trim: true,
        },
//endJStransmitter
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
export default model('Seguro_de_salud',seguro_de_saludSchema);