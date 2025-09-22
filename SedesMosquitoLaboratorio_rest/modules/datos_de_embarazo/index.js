//initJSpatient_id
import Paciente from '../paciente/model.js';
//endJSpatient_id
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Datos_de_embarazo from './model.js';
//imports
const routes = express.Router();
async function searchDatos_de_embarazo(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJSlastmenstruationdate
lastmenstruationdate: searchParams?.all,
//endJSlastmenstruationdate
//initJSchildbirthdate
childbirthdate: searchParams?.all,
//endJSchildbirthdate
//initJSdisease
disease: searchParams?.all,
//endJSdisease
//initJSpatient_id
patient_id: searchParams?.all,
//endJSpatient_id
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJSlastmenstruationdate
        if (searchParams?.lastmenstruationdate) {
            const date = getQueryDate(searchParams.lastmenstruationdate);
            if (date) query.lastmenstruationdate = date;
        }
//endJSlastmenstruationdate
//initJSchildbirthdate
        if (searchParams?.childbirthdate) {
            const date = getQueryDate(searchParams.childbirthdate);
            if (date) query.childbirthdate = date;
        }
//endJSchildbirthdate
//initJSdisease
if (searchParams?.disease) query.disease = { $regex: searchParams.disease, $options: 'i' };
//endJSdisease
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
  if (!auth_required(req, res, ['read_datos_de_embarazo'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchDatos_de_embarazo(req?.body?.query?.search)
  }
  const query = await getAll(Datos_de_embarazo, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_datos_de_embarazo'], false)) return;
  const query = await getDocument(Datos_de_embarazo, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_datos_de_embarazo'], false)) return;
  try {
    var { datos_de_embarazo } = req.body;
    //validadores
    datos_de_embarazo.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Datos_de_embarazo(datos_de_embarazo).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_datos_de_embarazo'], false)) return;
  const { id } = req.params;
  try {
    var { datos_de_embarazo } = req.body;
    datos_de_embarazo.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Datos_de_embarazo.findByIdAndUpdate(id, {
      $set: datos_de_embarazo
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
  if (!auth_required(req, res, ['delete_datos_de_embarazo'], false)) return;
  const { id } = req.params;
  try {
    const datos_de_embarazo = await Datos_de_embarazo.findById(id);
//extrasDelete
    await Datos_de_embarazo.deleteOne({ _id: id });
    return res.status(200).json({ message: "Datos_de_embarazo Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;