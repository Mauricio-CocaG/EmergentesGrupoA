import { Schema, model } from "mongoose";

const hospitalSchema = new Schema({
    name: {
        type: Schema.Types.String,
        required: true,
        maxlength: 59,
        trim: true,
    },
    contact: {
        type: Schema.Types.String,
        required: true,
        maxlength: 60,
        trim: true,
    },
    network: {
        type: Schema.Types.String,
        required: true,
        maxlength: 5,
        trim: true,
    },
    sniscode: {
        type: Schema.Types.String,
        required: true,
        maxlength: 11,
        trim: true,
    },
    typehospital: {
        type: Schema.Types.String,
        required: true,
        maxlength: 2, // corregido aquí
        default: "1",
        trim: true,
    },
    comunity: {
        type: Schema.Types.String,
        required: true,
        trim: true,
    },
    municipalityid: {
        type: Schema.Types.ObjectId,
        required: true,
        ref: "Municipio",
    },
    last_user: {
        type: Schema.Types.ObjectId,
        ref: 'User'
    }
}, {
    timestamps: true,
    methods: {},
    statics: {},
    query: {}
});

export default model('Hospital', hospitalSchema);
