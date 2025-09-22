//initJSpatientid
import Paciente from '../paciente/model.js';
//endJSpatientid
//initJSmunicipalityid
import Municipio from '../municipio/model.js';
//endJSmunicipalityid
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Direccion from './model.js';
//imports
const routes = express.Router();
async function searchDireccion(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJScity
city: searchParams?.all,
//endJScity
//initJSneighborhood
neighborhood: searchParams?.all,
//endJSneighborhood
//initJSmunicipalityid
municipalityid: searchParams?.all,
//endJSmunicipalityid
//initJSpatientid
patientid: searchParams?.all,
//endJSpatientid
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJScity
if (searchParams?.city) query.city = { $regex: searchParams.city, $options: 'i' };
//endJScity
//initJSneighborhood
if (searchParams?.neighborhood) query.neighborhood = { $regex: searchParams.neighborhood, $options: 'i' };
//endJSneighborhood
//initJSmunicipalityid
            if (searchParams?.municipalityid) {
                let list = await Municipio.find({ name: { $regex: searchParams.municipalityid, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.municipalityid = { $in: list };
            }
//endJSmunicipalityid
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
  if (!auth_required(req, res, ['read_direccion'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchDireccion(req?.body?.query?.search)
  }
  const query = await getAll(Direccion, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_direccion'], false)) return;
  const query = await getDocument(Direccion, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_direccion'], false)) return;
  try {
    var { direccion } = req.body;
    //validadores
    direccion.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Direccion(direccion).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_direccion'], false)) return;
  const { id } = req.params;
  try {
    var { direccion } = req.body;
    direccion.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Direccion.findByIdAndUpdate(id, {
      $set: direccion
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
  if (!auth_required(req, res, ['delete_direccion'], false)) return;
  const { id } = req.params;
  try {
    const direccion = await Direccion.findById(id);
//extrasDelete
    await Direccion.deleteOne({ _id: id });
    return res.status(200).json({ message: "Direccion Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;