import { Schema, model } from "mongoose";
const pacienteSchema = new Schema({
    //initJSname
    name: {
        type: Schema.Types.String,
        required: true,
        uppercase: true,
        trim: true,
    },
    //endJSname
    //initJSlast_name
    last_name: {
        type: Schema.Types.String,
        trim: true,
    },
    //endJSlast_name
    //initJSsecond_last_name
    second_last_name: {
        type: Schema.Types.String,
        uppercase: true,
        trim: true,
    },
    //endJSsecond_last_name
    //initJSgender
    gender: {
        type: Schema.Types.String,
        required: true,
        default: "M",
        trim: true,
    },
    //endJSgender
    //initJSci
    ci: {
        type: Schema.Types.String,
        required: true,
        uppercase: true,
        trim: true,
    },
    //endJSci
    //initJSphone
    phone: {
        type: Schema.Types.String,
        required: true,
        trim: true,
    },
    //endJSphone
    //initJScode
    code: {
        type: Schema.Types.String,
        required: true,
        trim: true,
    },
    //endJScode
    //initJSuser_id
    user_id: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "User",
    },
    //endJSuser_id
    //initJSbirth_date
    birth_date: {
        type: Schema.Types.Date,
        required: true,
    },
    //endJSbirth_date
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
export default model('Paciente', pacienteSchema);