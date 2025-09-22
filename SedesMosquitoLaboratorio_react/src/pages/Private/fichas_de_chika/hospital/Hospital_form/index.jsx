//initJSmunicipalityid
import Autocomplete from "@/components/Autocomplete";
//endJSmunicipalityid
//initJStypehospital
import Select from "@/components/Select1";
//endJStypehospital
import Icon from "@/components/Icon";
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import Error from '@/components/Error';
import { StoreContext } from "@/context/store";
import './Hospital_form.css';
import client from "@/api";
export default function Hospital_form() {
    //essentials
    const { id } = useParams();
    const store = useContext(StoreContext);
    const navigate = useNavigate();
    const [errors, set_errors] = useState([]);
    //fields
    const [hospital, set_hospital] = useState({
        //initJSname
name: "",
//endJSname
//initJScontact
contact: "",
//endJScontact
//initJSnetwork
network: "",
//endJSnetwork
//initJSsniscode
sniscode: "",
//endJSsniscode
//initJStypehospital
typehospital: "1",
//endJStypehospital
//initJScomunity
comunity: "",
//endJScomunity
//initJSmunicipalityid
municipalityid: "",
//endJSmunicipalityid
//fieldsModel
    });
//extraStates
//initJSmunicipalityid
const [municipio_list, set_municipio_list] = useState([]);
//endJSmunicipalityid
//foreigns
    async function getForeigns() {
        store.setLoading(true);
        Promise.all([
//initJSmunicipalityid
client.post('/municipio/list').then(r => set_municipio_list(r?.data?.list || [])),
//endJSmunicipalityid
//callForeigns
        ]).finally(() => {
            store.setLoading(false);
        });
    }
    async function handleSubmit(e) {
        e.preventDefault();
        var errors = [];
        //initJSname
if (!hospital?.name) errors.push("El campo Nombre es obligatorio");
//endJSname
//initJScontact
if (!hospital?.contact) errors.push("El campo Contacto es obligatorio");
//endJScontact
//initJSnetwork
if (!hospital?.network) errors.push("El campo Red es obligatorio");
//endJSnetwork
//initJSsniscode
if (!hospital?.sniscode) errors.push("El campo Codigo Snis es obligatorio");
//endJSsniscode
//initJStypehospital
if (!hospital?.typehospital) errors.push("El campo Tipo de Hospital es obligatorio");
//endJStypehospital
//initJScomunity
if (!hospital?.comunity) errors.push("El campo Comunidad es obligatorio");
//endJScomunity
//initJSmunicipalityid
if (!hospital?.municipalityid) errors.push("El campo Municipio es obligatorio");
//endJSmunicipalityid
//validaciones
        if (errors.length == 0) {
            store.setLoading(true);
//beforeSend
            if (id) {
                client.put(`/hospital/update/${id}`, { hospital }).then(r => {
                    store.showSuccess({ message: "Hospital Actualizado", redirect: "/dashboard/hospital/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Actualizar Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            } else {
                client.post(`/hospital/create`, { hospital }).then(r => {
                    store.showSuccess({ message: "Hospital Creado", redirect: "/dashboard/hospital/list", navigate });
                }).catch(e => {
                    const errorMessage = e?.response?.data?.message || "Error al Crear Registro";
                    set_errors([errorMessage]);
                    store.showErrors([errorMessage]);
                }).finally(() => store.setLoading(false));
            }
        } else {
            set_errors([errors[0]]);
            store.showErrors([errors]);
        }
    }
//extraEffect
    useEffect(() => {
        getForeigns();
        if (id) {
            store.setLoading(true);
            client
                .post("/hospital/read", {
                    query: {
                        find: { _id: id },
                    },
                })
                .then((r) => {
                    const fetchedData = r?.data || {};
                    const update = Object.keys(hospital).reduce((acc, key) => {
                        acc[key] = fetchedData.hasOwnProperty(key) && fetchedData[key] !== null ? fetchedData[key] : hospital[key];
                        return acc;
                    }, {});
//convertRead
                    set_hospital(update);
                })
                .finally(() => store.setLoading(false));
        }
    }, [id]);
    return (
        <>
            <div className="px-2 py-1 sm:py-2 xl:py-4">
                <div className="bg-gray-50 px-1  py-0.5 sm:py-0.5 2xl:py-1  sm:flex flex flex-wrap-reverse sm:items-center w-full">
                    <div className="sm:flex-auto">
                        <h1 className="ttext-balance 2xl:text-xl sm:text-lg text-sm  mt-2 sm:mt-0 font-semibold text-gray-900 uppercase">{id ? "EDITAR Hospital" : "REGISTRAR Hospital"}</h1>
                    </div>
                    <div className="ml-8 sm:ml-0 flex-none">
                        <Link
                            to="../hospital/list"
                            type="button"
                            className="inline-flex items-center justify-center rounded-md border border-gray-300 shadow-sm bg-transparent 2xl:px-6 px-4 py-2 text-sm font-medium text-black shadow-sm hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 sm:w-auto"
                        >
                            <Icon name="ArrowLeftCircleIcon" className="2xl:h-6 2xl:w-6 sm:mr-4 mr-1 sm:h-5 sm:w-5 h-4 w-4" />
                            Atras
                        </Link>
                    </div>
                </div>
                <div className="sm:mt-3 2xl:mt-4 mt-1 bg-gray-50 rounded-lg border border-gray-200">
                    <Error title="Error en el Formulario" errors={errors} />
                    <form onSubmit={handleSubmit} className="space-y-8 divide-y divide-gray-200">
                        <div className="px-4 py-4">
                            <div className="grid 2xl:grid-cols-5 lg:grid-cols-4 sm:grid-cols-2 grid-cols-1 2xl:gap-4 sm:gap-2 gap-1">
                                {/* initJSXname */}
        <div className="">
            <label htmlFor="name" className="block font-medium text-black 2xl:text-sm text-xs">
                Nombre
            </label>
            <input type="text" name="name" value={hospital?.name} onChange={e => set_hospital({ ...hospital, name: e.target.value })} required maxLength="59"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXname */}
{/* initJSXcontact */}
        <div className="">
            <label htmlFor="contact" className="block font-medium text-black 2xl:text-sm text-xs">
                Contacto
            </label>
            <input type="text" name="contact" value={hospital?.contact} onChange={e => set_hospital({ ...hospital, contact: e.target.value })} required maxLength="60"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXcontact */}
{/* initJSXnetwork */}
        <div className="">
            <label htmlFor="network" className="block font-medium text-black 2xl:text-sm text-xs">
                Red
            </label>
            <input type="text" name="network" value={hospital?.network} onChange={e => set_hospital({ ...hospital, network: e.target.value })} required maxLength="5"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXnetwork */}
{/* initJSXsniscode */}
        <div className="">
            <label htmlFor="sniscode" className="block font-medium text-black 2xl:text-sm text-xs">
               Codigo Snis
            </label>
            <input type="text" name="sniscode" value={hospital?.sniscode} onChange={e => set_hospital({ ...hospital, sniscode: e.target.value })} required maxLength="11"  className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md " />
        </div>
{/* endJSXsniscode */}
{/* initJSXtypehospital */}
                <div className="col-span-1">
                    <Select label="Seleccionar Tipo de Hospital" options={["1", "2", "3"]} value={hospital?.typehospital} setValue={e => set_hospital({ ...hospital, typehospital: e })} />
                </div>
{/* endJSXtypehospital */}
{/* initJSXcomunity */}
        <div className="">
            <label htmlFor="comunity" className="block text-sm font-medium text-gray-800">
                Comunidad
            </label>
            <textarea name="comunity" value={hospital?.comunity} onChange={e => set_hospital({ ...hospital, comunity: e.target.value })} required  rows="3" className="focus:ring-blue-300 focus:border-blue-300 block w-full shadow-sm 2xl:text-sm text-xs border-gray-300 rounded-md "/>
        </div>
{/* endJSXcomunity */}
{/* initJSXmunicipalityid */}
                <div className="col-span-1">
                    <Autocomplete label="Seleccionar Municipio" options={municipio_list} fields={["name"]} value={hospital?.municipalityid} setValue={e => set_hospital({ ...hospital, municipalityid: e })} />
                </div>
{/* endJSXmunicipalityid */}
{/* inputFields */}
                            </div>
                        </div>
                        <div className="p-2">
                            <div className="flex justify-end">
                                <Link
                                    to="../user/list"
                                    className="rounded-md border border-gray-300 bg-white py-2 px-4 text-sm font-medium text-gray-700 shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                >
                                    Cancelar
                                </Link>
                                <button
                                    type="submit"
                                    className="ml-3 inline-flex justify-center rounded-md border border-transparent bg-green-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2"
                                >
                                    Aceptar
                                </button>
                            </div>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}