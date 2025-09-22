//initJSpatientid
import Paciente from '../paciente/model.js';
//endJSpatientid
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Hospitalizacion from './model.js';
//imports
const routes = express.Router();
async function searchHospitalizacion(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
//initJSentrydate
entrydate: searchParams?.all,
//endJSentrydate
//initJStype
type: searchParams?.all,
//endJStype
//initJShospitalname
hospitalname: searchParams?.all,
//endJShospitalname
//initJSpatientid
patientid: searchParams?.all,
//endJSpatientid
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
//initJSentrydate
        if (searchParams?.entrydate) {
            const date = getQueryDate(searchParams.entrydate);
            if (date) query.entrydate = date;
        }
//endJSentrydate
//initJStype
if (searchParams?.type) query.type = { $regex: searchParams.type, $options: 'i' };
//endJStype
//initJShospitalname
if (searchParams?.hospitalname) query.hospitalname = { $regex: searchParams.hospitalname, $options: 'i' };
//endJShospitalname
//initJSpatientid
            if (searchParams?.patientid) {
                let list = await Paciente.find({ ci: { $regex: searchParams.patientid, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.patientid = { $in: list };
            }
//endJSpatientid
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
  if (!auth_required(req, res, ['read_hospitalizacion'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchHospitalizacion(req?.body?.query?.search)
  }
  const query = await getAll(Hospitalizacion, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_hospitalizacion'], false)) return;
  const query = await getDocument(Hospitalizacion, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_hospitalizacion'], false)) return;
  try {
    var { hospitalizacion } = req.body;
    //validadores
    hospitalizacion.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Hospitalizacion(hospitalizacion).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_hospitalizacion'], false)) return;
  const { id } = req.params;
  try {
    var { hospitalizacion } = req.body;
    hospitalizacion.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Hospitalizacion.findByIdAndUpdate(id, {
      $set: hospitalizacion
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
  if (!auth_required(req, res, ['delete_hospitalizacion'], false)) return;
  const { id } = req.params;
  try {
    const hospitalizacion = await Hospitalizacion.findById(id);
//extrasDelete
    await Hospitalizacion.deleteOne({ _id: id });
    return res.status(200).json({ message: "Hospitalizacion Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;