import express from 'express';
import { auth_required, getAll, getDocument } from '../../utils/index.js';
import { convertToOr, getQueryDate } from '../../utils/database.js';
import User from '../user/model.js';
import Municipio from '../municipio/model.js';
import laboratorio from './model.js';

const routes = express.Router();

async function searchlaboratorio(searchParams) {
  let query = {};
  if (searchParams?.all) searchParams = {
    all: searchParams?.all,
    name: searchParams?.all,
    code_conalab: searchParams?.all,
    type: searchParams?.all,
    level: searchParams?.all,
    municipalityid: searchParams?.all,
    createdAt: searchParams?.all,
    updatedAt: searchParams?.all,
  };

  if (searchParams?.name) query.name = { $regex: searchParams.name, $options: 'i' };
  if (searchParams?.code_conalab) query.code_conalab = { $regex: searchParams.code_conalab, $options: 'i' };
  if (searchParams?.type) query.type = { $regex: searchParams.type, $options: 'i' };
  if (searchParams?.level) query.level = { $regex: searchParams.level, $options: 'i' };

  if (searchParams?.municipalityid) {
    let list = await Municipio.find({ name: { $regex: searchParams.municipalityid, $options: 'i' } }).exec();
    list = list.map(l => l._id);
    if (list.length > 0) query.municipalityid = { $in: list };
  }

  if (searchParams?.last_user) {
    const user = await User.findOne({ name: { $regex: searchParams.last_user, $options: 'i' } }).exec();
    if (user?._id) query.last_user = { $in: [user._id] };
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

// LIST
routes.post('/list', async function (req, res) {
  if (!auth_required(req, res, ['read_laboratorio'], false)) return;

  if (req?.body?.query?.search) {
    req.body.query.find = {
      ...req.body.query.find,
      ...await searchlaboratorio(req?.body?.query?.search)
    };
  }

  const query = await getAll(laboratorio, req, res);
  if (query) return res.status(200).json(query);
});

// READ
routes.post('/read', async function (req, res) {
  if (!auth_required(req, res, ['read_laboratorio'], false)) return;

  const query = await getDocument(laboratorio, req, res);
  if (query) delete query._doc.password;

  if (query) return res.status(200).json(query);
});

// CREATE
routes.post('/create', async function (req, res) {
  if (!auth_required(req, res, ['create_laboratorio'], false)) return;

  try {
    const { laboratorio: data } = req.body;
    data.last_user = req.currentUser.id;

    const query = await new laboratorio(data).save();
    return res.status(200).json(query);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});

// UPDATE
routes.put('/update/:id', async function (req, res) {
  if (!auth_required(req, res, ['update_laboratorio'], false)) return;

  const { id } = req.params;

  try {
    const { laboratorio: data } = req.body;
    data.last_user = req.currentUser.id;

    const document = await laboratorio.findByIdAndUpdate(id, {
      $set: data
    }, { new: true });

    if (!document) return res.status(404).json({ message: "Documento no encontrado" });

    return res.status(200).json(document);
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});

// DELETE
routes.delete('/delete/:id', async function (req, res) {
  if (!auth_required(req, res, ['delete_laboratorio'], false)) return;

  const { id } = req.params;

  try {
    const doc = await laboratorio.findById(id);
    if (!doc) return res.status(404).json({ message: "Documento no encontrado" });

    await doc.deleteOne();
    return res.status(200).json({ message: "Laboratorio eliminado" });
  } catch (error) {
    console.error(error);
    return res.status(400).json({ message: "Datos Inválidos", error });
  }
});

export default routes;
