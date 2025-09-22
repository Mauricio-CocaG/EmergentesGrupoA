import { Schema, model } from "mongoose";
const enfermedadSchema = new Schema({
//initJSname
name: [{
            type: Schema.Types.String,
            required: true,
            maxlength: 60,
            trim: true,
        }],
//endJSname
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
export default model('Enfermedad',enfermedadSchema);