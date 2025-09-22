//initJSfile_id
import Archivo from '../archivo/model.js';
//endJSfile_id
//initJSdisease_id
import Enfermedad from '../enfermedad/model.js';
//endJSdisease_id
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Caso from './model.js';
//imports
const routes = express.Router();
async function searchCaso(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJScasetype
casetype: searchParams?.all,
//endJScasetype
//initJSmethod
method: searchParams?.all,
//endJSmethod
//initJSdisease_id
disease_id: searchParams?.all,
//endJSdisease_id
//initJSfile_id
file_id: searchParams?.all,
//endJSfile_id
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJScasetype
if (searchParams?.casetype) query.casetype = { $regex: searchParams.casetype, $options: 'i' };
//endJScasetype
//initJSmethod
if (searchParams?.method) query.method = { $regex: searchParams.method, $options: 'i' };
//endJSmethod
//initJSdisease_id
            if (searchParams?.disease_id) {
                let list = await Enfermedad.find({ name: { $regex: searchParams.disease_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.disease_id = { $in: list };
            }
//endJSdisease_id
//initJSfile_id
            if (searchParams?.file_id) {
                let list = await Archivo.find({ code: { $regex: searchParams.file_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.file_id = { $in: list };
            }
//endJSfile_id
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
  if (!auth_required(req, res, ['read_caso'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchCaso(req?.body?.query?.search)
  }
  const query = await getAll(Caso, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_caso'], false)) return;
  const query = await getDocument(Caso, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_caso'], false)) return;
  try {
    var { caso } = req.body;
    //validadores
    caso.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Caso(caso).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_caso'], false)) return;
  const { id } = req.params;
  try {
    var { caso } = req.body;
    caso.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Caso.findByIdAndUpdate(id, {
      $set: caso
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
  if (!auth_required(req, res, ['delete_caso'], false)) return;
  const { id } = req.params;
  try {
    const caso = await Caso.findById(id);
//extrasDelete
    await Caso.deleteOne({ _id: id });
    return res.status(200).json({ message: "Caso Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;