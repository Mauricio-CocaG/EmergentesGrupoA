//initJShospitalized_id
import Hospitalizacion from '../hospitalizacion/model.js';
//endJShospitalized_id
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Alta_hospitalitaria from './model.js';
//imports
const routes = express.Router();
async function searchAlta_hospitalitaria(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJSdischargetype
dischargetype: searchParams?.all,
//endJSdischargetype
//initJSdischargedate
dischargedate: searchParams?.all,
//endJSdischargedate
//initJShospitalized_id
hospitalized_id: searchParams?.all,
//endJShospitalized_id
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJSdischargetype
if (searchParams?.dischargetype) query.dischargetype = { $regex: searchParams.dischargetype, $options: 'i' };
//endJSdischargetype
//initJSdischargedate
        if (searchParams?.dischargedate) {
            const date = getQueryDate(searchParams.dischargedate);
            if (date) query.dischargedate = date;
        }
//endJSdischargedate
//initJShospitalized_id
            if (searchParams?.hospitalized_id) {
                let list = await Hospitalizacion.find({ hospitalname: { $regex: searchParams.hospitalized_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.hospitalized_id = { $in: list };
            }
//endJShospitalized_id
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
  if (!auth_required(req, res, ['read_alta_hospitalitaria'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchAlta_hospitalitaria(req?.body?.query?.search)
  }
  const query = await getAll(Alta_hospitalitaria, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_alta_hospitalitaria'], false)) return;
  const query = await getDocument(Alta_hospitalitaria, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_alta_hospitalitaria'], false)) return;
  try {
    var { alta_hospitalitaria } = req.body;
    //validadores
    alta_hospitalitaria.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Alta_hospitalitaria(alta_hospitalitaria).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_alta_hospitalitaria'], false)) return;
  const { id } = req.params;
  try {
    var { alta_hospitalitaria } = req.body;
    alta_hospitalitaria.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Alta_hospitalitaria.findByIdAndUpdate(id, {
      $set: alta_hospitalitaria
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
  if (!auth_required(req, res, ['delete_alta_hospitalitaria'], false)) return;
  const { id } = req.params;
  try {
    const alta_hospitalitaria = await Alta_hospitalitaria.findById(id);
//extrasDelete
    await Alta_hospitalitaria.deleteOne({ _id: id });
    return res.status(200).json({ message: "Alta_hospitalitaria Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;