import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Seguro_de_salud from './model.js';
//imports
const routes = express.Router();
async function searchSeguro_de_salud(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJSname
name: searchParams?.all,
//endJSname
//initJStransmitter
transmitter: searchParams?.all,
//endJStransmitter
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJSname
if (searchParams?.name) query.name = { $regex: searchParams.name, $options: 'i' };
//endJSname
//initJStransmitter
if (searchParams?.transmitter) query.transmitter = { $regex: searchParams.transmitter, $options: 'i' };
//endJStransmitter
//ifSearch
  if (searchParams?.last_user) {
    let id = await User.findOne({ name: { $regex: searchParams.last_user, $options: 'i' } }).exec()._id;
    if (id) query.last_user = { $in: id };
  }
  if (searchParams?.createdAt) {
    const date = getQueryDate(searchParams.createdAt);
    if (date) query.createdAt = date;
  }
  if (searchParams?.updatedAt) {
    const date = getQueryDate(searchParams.updatedAt);
    if (date) query.updatedAt = date;
  }
  if (searchParams?.all) query = convertToOr(query);
  return query;
}
//GET
routes.post('/list', async function (req, res) {
  if (!auth_required(req, res, ['read_seguro_de_salud'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchSeguro_de_salud(req?.body?.query?.search)
  }
  const query = await getAll(Seguro_de_salud, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_seguro_de_salud'], false)) return;
  const query = await getDocument(Seguro_de_salud, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_seguro_de_salud'], false)) return;
  try {
    var { seguro_de_salud } = req.body;
    //validadores
    seguro_de_salud.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Seguro_de_salud(seguro_de_salud).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_seguro_de_salud'], false)) return;
  const { id } = req.params;
  try {
    var { seguro_de_salud } = req.body;
    seguro_de_salud.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Seguro_de_salud.findByIdAndUpdate(id, {
      $set: seguro_de_salud
    }, { new: true });
    if (!document) {
      return res.status(404).json({ message: "Documento no encontrado" });
    }
    return res.status(200).json(document);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//DELETE
routes.delete('/delete/:id', async function (req, res) {
  if (!auth_required(req, res, ['delete_seguro_de_salud'], false)) return;
  const { id } = req.params;
  try {
    const seguro_de_salud = await Seguro_de_salud.findById(id);
//extrasDelete
    await Seguro_de_salud.deleteOne({ _id: id });
    return res.status(200).json({ message: "Seguro_de_salud Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;