//initJSmunicipalityid
import Municipio from '../municipio/model.js';
//endJSmunicipalityid
import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Hospital from './model.js';
//imports
const routes = express.Router();
async function searchHospital(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJSname
name: searchParams?.all,
//endJSname
//initJScontact
contact: searchParams?.all,
//endJScontact
//initJSnetwork
network: searchParams?.all,
//endJSnetwork
//initJSsniscode
sniscode: searchParams?.all,
//endJSsniscode
//initJStypehospital
typehospital: searchParams?.all,
//endJStypehospital
//initJScomunity
comunity: searchParams?.all,
//endJScomunity
//initJSmunicipalityid
municipalityid: searchParams?.all,
//endJSmunicipalityid
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJSname
if (searchParams?.name) query.name = { $regex: searchParams.name, $options: 'i' };
//endJSname
//initJScontact
if (searchParams?.contact) query.contact = { $regex: searchParams.contact, $options: 'i' };
//endJScontact
//initJSnetwork
if (searchParams?.network) query.network = { $regex: searchParams.network, $options: 'i' };
//endJSnetwork
//initJSsniscode
if (searchParams?.sniscode) query.sniscode = { $regex: searchParams.sniscode, $options: 'i' };
//endJSsniscode
//initJStypehospital
if (searchParams?.typehospital) query.typehospital = { $regex: searchParams.typehospital, $options: 'i' };
//endJStypehospital
//initJScomunity
if (searchParams?.comunity) query.comunity = { $regex: searchParams.comunity, $options: 'i' };
//endJScomunity
//initJSmunicipalityid
            if (searchParams?.municipalityid) {
                let list = await Municipio.find({ name: { $regex: searchParams.municipalityid, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.municipalityid = { $in: list };
            }
//endJSmunicipalityid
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
  if (!auth_required(req, res, ['read_hospital'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchHospital(req?.body?.query?.search)
  }
  const query = await getAll(Hospital, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_hospital'], false)) return;
  const query = await getDocument(Hospital, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_hospital'], false)) return;
  try {
    var { hospital } = req.body;
    //validadores
    hospital.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Hospital(hospital).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_hospital'], false)) return;
  const { id } = req.params;
  try {
    var { hospital } = req.body;
    hospital.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Hospital.findByIdAndUpdate(id, {
      $set: hospital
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
  if (!auth_required(req, res, ['delete_hospital'], false)) return;
  const { id } = req.params;
  try {
    const hospital = await Hospital.findById(id);
//extrasDelete
    await Hospital.deleteOne({ _id: id });
    return res.status(200).json({ message: "Hospital Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;