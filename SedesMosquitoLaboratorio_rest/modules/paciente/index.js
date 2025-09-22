import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Paciente from './model.js';
//imports
const routes = express.Router();
async function searchPaciente(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    //initJSname
name: searchParams?.all,
//endJSname
//initJSlast_name
last_name: searchParams?.all,
//endJSlast_name
//initJSsecond_last_name
second_last_name: searchParams?.all,
//endJSsecond_last_name
//initJSgender
gender: searchParams?.all,
//endJSgender
//initJSci
ci: searchParams?.all,
//endJSci
//initJSphone
phone: searchParams?.all,
//endJSphone
//initJScode
code: searchParams?.all,
//endJScode
//initJSuser_id
user_id: searchParams?.all,
//endJSuser_id
//initJSbirth_date
birth_date: searchParams?.all,
//endJSbirth_date
//fieldsSearch
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  }
  //initJSname
if (searchParams?.name) query.name = { $regex: searchParams.name, $options: 'i' };
//endJSname
//initJSlast_name
if (searchParams?.last_name) query.last_name = { $regex: searchParams.last_name, $options: 'i' };
//endJSlast_name
//initJSsecond_last_name
if (searchParams?.second_last_name) query.second_last_name = { $regex: searchParams.second_last_name, $options: 'i' };
//endJSsecond_last_name
//initJSgender
if (searchParams?.gender) query.gender = { $regex: searchParams.gender, $options: 'i' };
//endJSgender
//initJSci
if (searchParams?.ci) query.ci = { $regex: searchParams.ci, $options: 'i' };
//endJSci
//initJSphone
if (searchParams?.phone) query.phone = { $regex: searchParams.phone, $options: 'i' };
//endJSphone
//initJScode
if (searchParams?.code) query.code = { $regex: searchParams.code, $options: 'i' };
//endJScode
//initJSuser_id
            if (searchParams?.user_id) {
                let list = await User.find({ name: { $regex: searchParams.user_id, $options: 'i' }}).exec();
                list = list.map(l => l._id);
                if (list.length > 0) query.user_id = { $in: list };
            }
//endJSuser_id
//initJSbirth_date
        if (searchParams?.birth_date) {
            const date = getQueryDate(searchParams.birth_date);
            if (date) query.birth_date = date;
        }
//endJSbirth_date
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
  if (!auth_required(req, res, ['read_paciente'], false)) return;
  if (req?.body?.query?.search) req.body.query.find = {
    ...req.body.query.find,
    ...await searchPaciente(req?.body?.query?.search)
  }
  const query = await getAll(Paciente, req, res);
  if (query) return res.status(200).json(query);
});
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_paciente'], false)) return;
  const query = await getDocument(Paciente, req, res);
  if (query) delete query._doc.password;
  if (query) return res.status(200).json(query);
});
//POST
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_paciente'], false)) return;
  try {
    var { paciente } = req.body;
    //validadores
    paciente.last_user = req.currentUser.id;
    //extrasCreate
    var query = await new Paciente(paciente).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
//PUT
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_paciente'], false)) return;
  const { id } = req.params;
  try {
    var { paciente } = req.body;
    paciente.last_user = req.currentUser.id;
    //extrasUpdate
    const document = await Paciente.findByIdAndUpdate(id, {
      $set: paciente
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
  if (!auth_required(req, res, ['delete_paciente'], false)) return;
  const { id } = req.params;
  try {
    const paciente = await Paciente.findById(id);
//extrasDelete
    await Paciente.deleteOne({ _id: id });
    return res.status(200).json({ message: "Paciente Delete" })
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});
export default routes;