import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Sintomas from './model.js';
//imports
const routes = express.Router();
async function searchSintomas(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJSsymptomname
symptomname: searchParams?.all,
//endJSsymptomname
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJSsymptomname
if (searchParams?.symptomname) query.symptomname = { $regex: searchParams.symptomname, $options: 'i' };
//endJSsymptomname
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
  if (!auth_required(req, res, ['read_sintomas'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchSintomas(req?.body?.query?.search)
  }
  const query = await getAll(Sintomas, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_sintomas'], false)) return;
  const query = await getDocument(Sintomas, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_sintomas'], false)) return;
  try {
    var { sintomas } = req.body;
    //validadores
    sintomas.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Sintomas(sintomas).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_sintomas'], false)) return;
  const { id } = req.params;
  try {
    var { sintomas } = req.body;
    sintomas.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Sintomas.findByIdAndUpdate(id, {
      $set: sintomas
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
  if (!auth_required(req, res, ['delete_sintomas'], false)) return;
  const { id } = req.params;
  try {
    const sintomas = await Sintomas.findById(id);
//extrasDelete
    await Sintomas.deleteOne({ _id: id });
    return res.status(200).json({ message: "Sintomas Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;