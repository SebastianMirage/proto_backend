import Cliente from "../models/cliente.js";

const registrar = async (req, res) => {
  const { email } = req.body;
  const usuarioExistente = await Cliente.findOne({ email });

  if (usuarioExistente) {
    res.json("Usuario ya existente");
    res.status(400);
    return;
  }

  try {
    const cliente = new Cliente(req.body);
    const nuevoCliente = cliente.save();

    res.json(nuevoCliente);

  } catch (error) {
    console.log(error)
  }
};

export default registrar;
