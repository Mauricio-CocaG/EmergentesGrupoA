//initJSpatient_id
import Paciente from '../paciente/model.js';
//endJSpatient_id
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Archivo from './model.js';
//imports
const routes = express.Router();
async function searchArchivo(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJScode
code: searchParams?.all,
//endJScode
//initJSsymptoms_date
symptoms_date: searchParams?.all,
//endJSsymptoms_date
//initJSdiscovery_method
discovery_method: searchParams?.all,
//endJSdiscovery_method
//initJSepidemiologica_week
epidemiologica_week: searchParams?.all,
//endJSepidemiologica_week
//initJSuser_id
user_id: searchParams?.all,
//endJSuser_id
//initJSpatient_id
patient_id: searchParams?.all,
//endJSpatient_id
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJScode
if (searchParams?.code) query.code = { $regex: searchParams.code, $options: 'i' };
//endJScode
//initJSsymptoms_date
        if (searchParams?.symptoms_date) {
            const date = getQueryDate(searchParams.symptoms_date);
            if (date) query.symptoms_date = date;
        }
//endJSsymptoms_date
//initJSdiscovery_method
if (searchParams?.discovery_method) query.discovery_method = { $regex: searchParams.discovery_method, $options: 'i' };
//endJSdiscovery_method
//initJSepidemiologica_week
if (searchParams?.epidemiologica_week) query.epidemiologica_week = { $regex: searchParams.epidemiologica_week, $options: 'i' };
//endJSepidemiologica_week
//initJSuser_id
            if (searchParams?.user_id) {
                let list = await User.find({ name: { $regex: searchParams.user_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.user_id = { $in: list };
            }
//endJSuser_id
//initJSpatient_id
            if (searchParams?.patient_id) {
                let list = await Paciente.find({ ci: { $regex: searchParams.patient_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.patient_id = { $in: list };
            }
//endJSpatient_id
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
  if (!auth_required(req, res, ['read_archivo'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchArchivo(req?.body?.query?.search)
  }
  const query = await getAll(Archivo, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_archivo'], false)) return;
  const query = await getDocument(Archivo, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_archivo'], false)) return;
  try {
    var { archivo } = req.body;
    //validadores
    archivo.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Archivo(archivo).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_archivo'], false)) return;
  const { id } = req.params;
  try {
    var { archivo } = req.body;
    archivo.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Archivo.findByIdAndUpdate(id, {
      $set: archivo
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
  if (!auth_required(req, res, ['delete_archivo'], false)) return;
  const { id } = req.params;
  try {
    const archivo = await Archivo.findById(id);
//extrasDelete
    await Archivo.deleteOne({ _id: id });
    return res.status(200).json({ message: "Archivo Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;