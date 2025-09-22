//initJSinsurance_id
import Seguro_de_salud from '../seguro_de_salud/model.js';
//endJSinsurance_id
//initJSpatient_id
import Paciente from '../paciente/model.js';
//endJSpatient_id
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Seguro_del_paciente from './model.js';
//imports
const routes = express.Router();
async function searchSeguro_del_paciente(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJStypeinsured
typeinsured: searchParams?.all,
//endJStypeinsured
//initJSinsuredrecord
insuredrecord: searchParams?.all,
//endJSinsuredrecord
//initJSpatient_id
patient_id: searchParams?.all,
//endJSpatient_id
//initJSinsurance_id
insurance_id: searchParams?.all,
//endJSinsurance_id
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJStypeinsured
if (searchParams?.typeinsured) query.typeinsured = { $regex: searchParams.typeinsured, $options: 'i' };
//endJStypeinsured
//initJSinsuredrecord
if (searchParams?.insuredrecord) query.insuredrecord = { $regex: searchParams.insuredrecord, $options: 'i' };
//endJSinsuredrecord
//initJSpatient_id
            if (searchParams?.patient_id) {
                let list = await Paciente.find({ ci: { $regex: searchParams.patient_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.patient_id = { $in: list };
            }
//endJSpatient_id
//initJSinsurance_id
            if (searchParams?.insurance_id) {
                let list = await Seguro_de_salud.find({ name: { $regex: searchParams.insurance_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.insurance_id = { $in: list };
            }
//endJSinsurance_id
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
  if (!auth_required(req, res, ['read_seguro_del_paciente'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchSeguro_del_paciente(req?.body?.query?.search)
  }
  const query = await getAll(Seguro_del_paciente, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_seguro_del_paciente'], false)) return;
  const query = await getDocument(Seguro_del_paciente, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_seguro_del_paciente'], false)) return;
  try {
    var { seguro_del_paciente } = req.body;
    //validadores
    seguro_del_paciente.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Seguro_del_paciente(seguro_del_paciente).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_seguro_del_paciente'], false)) return;
  const { id } = req.params;
  try {
    var { seguro_del_paciente } = req.body;
    seguro_del_paciente.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Seguro_del_paciente.findByIdAndUpdate(id, {
      $set: seguro_del_paciente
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
  if (!auth_required(req, res, ['delete_seguro_del_paciente'], false)) return;
  const { id } = req.params;
  try {
    const seguro_del_paciente = await Seguro_del_paciente.findById(id);
//extrasDelete
    await Seguro_del_paciente.deleteOne({ _id: id });
    return res.status(200).json({ message: "Seguro_del_paciente Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;