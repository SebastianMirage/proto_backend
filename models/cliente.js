import mongoose from "mongoose";

const clienteSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    lastname: {
        type: String,
        required: false
    },
    email: {
        type: String,
        require: true,
        unique: true
    }, 
});

const Cliente = mongoose.model('Cliente', clienteSchema);

export default Cliente;