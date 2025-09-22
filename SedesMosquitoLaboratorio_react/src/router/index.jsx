import { createBrowserRouter } from "react-router-dom";
import { lazy, Suspense } from "react";
import App from "../App";
import Public from '../pages/Public';
import Private from '../pages/Private';
import Login from '../pages/Public/Login1';
import Loading from '../components/Loading';
import PermissionCheck from '../components/PermissionCheck';
import User_list from "@/pages/Private/admin/user/User_list";
import User_report from "@/pages/Private/admin/user/User_report";
import User_form from "@/pages/Private/admin/user/User_form";
import User_detail from "@/pages/Private/admin/user/User_detail";
import User_profile from "@/pages/Private/admin/user/User_profile";
import User_delete from "@/pages/Private/admin/user/User_delete";
import Group_list from "@/pages/Private/admin/group/Group_list";
import Group_report from "@/pages/Private/admin/group/Group_report";
import Group_form from "@/pages/Private/admin/group/Group_form";
import Group_detail from "@/pages/Private/admin/group/Group_detail";
import Group_delete from "@/pages/Private/admin/group/Group_delete";
import Archivo_list from "@/pages/Private/fichas_de_chika/archivo/Archivo_list";
import Archivo_report from "@/pages/Private/fichas_de_chika/archivo/Archivo_report";
import Archivo_form from "@/pages/Private/fichas_de_chika/archivo/Archivo_form";
import Archivo_detail from "@/pages/Private/fichas_de_chika/archivo/Archivo_detail";
import Archivo_delete from "@/pages/Private/fichas_de_chika/archivo/Archivo_delete";
import Paciente_list from "@/pages/Private/pacientes/paciente/Paciente_list";
import Paciente_report from "@/pages/Private/pacientes/paciente/Paciente_report";
import Paciente_form from "@/pages/Private/pacientes/paciente/Paciente_form";
import Paciente_detail from "@/pages/Private/pacientes/paciente/Paciente_detail";
import Paciente_delete from "@/pages/Private/pacientes/paciente/Paciente_delete";
import laboratorio_list from "@/pages/Private/laboratorio/laboratorio/laboratorio_list";
import laboratorio_report from "@/pages/Private/laboratorio/laboratorio/laboratorio_report";
import laboratorio_form from "@/pages/Private/laboratorio/laboratorio/laboratorio_form";
import laboratorio_detail from "@/pages/Private/laboratorio/laboratorio/laboratorio_detail";
import laboratorio_delete from "@/pages/Private/laboratorio/laboratorio/laboratorio_delete";
import Municipio_list from "@/pages/Private/laboratorio/municipio/Municipio_list";
import Municipio_report from "@/pages/Private/laboratorio/municipio/Municipio_report";
import Municipio_form from "@/pages/Private/laboratorio/municipio/Municipio_form";
import Municipio_detail from "@/pages/Private/laboratorio/municipio/Municipio_detail";
import Municipio_delete from "@/pages/Private/laboratorio/municipio/Municipio_delete";
import Enfermedad_list from "@/pages/Private/pacientes/enfermedad/Enfermedad_list";
import Enfermedad_report from "@/pages/Private/pacientes/enfermedad/Enfermedad_report";
import Enfermedad_form from "@/pages/Private/pacientes/enfermedad/Enfermedad_form";
import Enfermedad_detail from "@/pages/Private/pacientes/enfermedad/Enfermedad_detail";
import Enfermedad_delete from "@/pages/Private/pacientes/enfermedad/Enfermedad_delete";
import Sintomas_list from "@/pages/Private/pacientes/sintomas/Sintomas_list";
import Sintomas_report from "@/pages/Private/pacientes/sintomas/Sintomas_report";
import Sintomas_form from "@/pages/Private/pacientes/sintomas/Sintomas_form";
import Sintomas_detail from "@/pages/Private/pacientes/sintomas/Sintomas_detail";
import Sintomas_delete from "@/pages/Private/pacientes/sintomas/Sintomas_delete";
import Seguro_de_salud_list from "@/pages/Private/pacientes/seguro_de_salud/Seguro_de_salud_list";
import Seguro_de_salud_report from "@/pages/Private/pacientes/seguro_de_salud/Seguro_de_salud_report";
import Seguro_de_salud_form from "@/pages/Private/pacientes/seguro_de_salud/Seguro_de_salud_form";
import Seguro_de_salud_detail from "@/pages/Private/pacientes/seguro_de_salud/Seguro_de_salud_detail";
import Seguro_de_salud_delete from "@/pages/Private/pacientes/seguro_de_salud/Seguro_de_salud_delete";
import Hospital_list from "@/pages/Private/fichas_de_chika/hospital/Hospital_list";
import Hospital_report from "@/pages/Private/fichas_de_chika/hospital/Hospital_report";
import Hospital_form from "@/pages/Private/fichas_de_chika/hospital/Hospital_form";
import Hospital_detail from "@/pages/Private/fichas_de_chika/hospital/Hospital_detail";
import Hospital_delete from "@/pages/Private/fichas_de_chika/hospital/Hospital_delete";
import Caso_list from "@/pages/Private/fichas_de_chika/caso/Caso_list";
import Caso_report from "@/pages/Private/fichas_de_chika/caso/Caso_report";
import Caso_form from "@/pages/Private/fichas_de_chika/caso/Caso_form";
import Caso_detail from "@/pages/Private/fichas_de_chika/caso/Caso_detail";
import Caso_delete from "@/pages/Private/fichas_de_chika/caso/Caso_delete";
import Sintomas_por_ficha_y_enfermedad_list from "@/pages/Private/fichas_de_chika/sintomas_por_ficha_y_enfermedad/Sintomas_por_ficha_y_enfermedad_list";
import Sintomas_por_ficha_y_enfermedad_report from "@/pages/Private/fichas_de_chika/sintomas_por_ficha_y_enfermedad/Sintomas_por_ficha_y_enfermedad_report";
import Sintomas_por_ficha_y_enfermedad_form from "@/pages/Private/fichas_de_chika/sintomas_por_ficha_y_enfermedad/Sintomas_por_ficha_y_enfermedad_form";
import Sintomas_por_ficha_y_enfermedad_detail from "@/pages/Private/fichas_de_chika/sintomas_por_ficha_y_enfermedad/Sintomas_por_ficha_y_enfermedad_detail";
import Sintomas_por_ficha_y_enfermedad_delete from "@/pages/Private/fichas_de_chika/sintomas_por_ficha_y_enfermedad/Sintomas_por_ficha_y_enfermedad_delete";
import Direccion_list from "@/pages/Private/pacientes/direccion/Direccion_list";
import Direccion_report from "@/pages/Private/pacientes/direccion/Direccion_report";
import Direccion_form from "@/pages/Private/pacientes/direccion/Direccion_form";
import Direccion_detail from "@/pages/Private/pacientes/direccion/Direccion_detail";
import Direccion_delete from "@/pages/Private/pacientes/direccion/Direccion_delete";
import Datos_de_embarazo_list from "@/pages/Private/pacientes/datos_de_embarazo/Datos_de_embarazo_list";
import Datos_de_embarazo_report from "@/pages/Private/pacientes/datos_de_embarazo/Datos_de_embarazo_report";
import Datos_de_embarazo_form from "@/pages/Private/pacientes/datos_de_embarazo/Datos_de_embarazo_form";
import Datos_de_embarazo_detail from "@/pages/Private/pacientes/datos_de_embarazo/Datos_de_embarazo_detail";
import Datos_de_embarazo_delete from "@/pages/Private/pacientes/datos_de_embarazo/Datos_de_embarazo_delete";
import Hospitalizacion_list from "@/pages/Private/fichas_de_chika/hospitalizacion/Hospitalizacion_list";
import Hospitalizacion_report from "@/pages/Private/fichas_de_chika/hospitalizacion/Hospitalizacion_report";
import Hospitalizacion_form from "@/pages/Private/fichas_de_chika/hospitalizacion/Hospitalizacion_form";
import Hospitalizacion_detail from "@/pages/Private/fichas_de_chika/hospitalizacion/Hospitalizacion_detail";
import Hospitalizacion_delete from "@/pages/Private/fichas_de_chika/hospitalizacion/Hospitalizacion_delete";
import Alta_hospitalitaria_list from "@/pages/Private/pacientes/alta_hospitalitaria/Alta_hospitalitaria_list";
import Alta_hospitalitaria_report from "@/pages/Private/pacientes/alta_hospitalitaria/Alta_hospitalitaria_report";
import Alta_hospitalitaria_form from "@/pages/Private/pacientes/alta_hospitalitaria/Alta_hospitalitaria_form";
import Alta_hospitalitaria_detail from "@/pages/Private/pacientes/alta_hospitalitaria/Alta_hospitalitaria_detail";
import Alta_hospitalitaria_delete from "@/pages/Private/pacientes/alta_hospitalitaria/Alta_hospitalitaria_delete";
import Seguro_del_paciente_list from "@/pages/Private/pacientes/seguro_del_paciente/Seguro_del_paciente_list";
import Seguro_del_paciente_report from "@/pages/Private/pacientes/seguro_del_paciente/Seguro_del_paciente_report";
import Seguro_del_paciente_form from "@/pages/Private/pacientes/seguro_del_paciente/Seguro_del_paciente_form";
import Seguro_del_paciente_detail from "@/pages/Private/pacientes/seguro_del_paciente/Seguro_del_paciente_detail";
import Seguro_del_paciente_delete from "@/pages/Private/pacientes/seguro_del_paciente/Seguro_del_paciente_delete";
//importsVistas
const Dashboard = lazy(() => import('@/components/Dashboard3'));
const NotFound = lazy(() => import('@/pages/Public/Errors/404'));
//Renderizacion ligera de paginas
//Crear otra funcion para publico si utilizara
function Page({ Component, permissions }) {
    //const path=`../pages/Private/${component}`;
    //const Component=lazy(() => import(/* @vite-ignore */ path));
    if (permissions && permissions.length)
        return (
            <PermissionCheck permissions={permissions}>
                <Suspense fallback={<Loading />}>
                    <Component />
                </Suspense>
            </PermissionCheck>
        );
    else
        return (
            <Suspense fallback={<Loading />}>
                <Component />
            </Suspense>
        );
}
const publicRoutes = [
    {
        path: "/",
        element: <Public />,
    },
    {
        path: "/login",
        element: <Login />,
    }
];
//required Authentication
const privateRoutes = [
    {
        element: <Private />,
        children: [
            {
                path: '/dashboard',
                element: <Suspense fallback={<Loading />}><Dashboard /></Suspense>,
                children: [
                    { path: 'user/list', element: <Page Component={User_list} permissions={['read_user']} /> },
                    { path: 'user/report', element: <Page Component={User_report} permissions={['report_user']} /> },
                    { path: 'user/create', element: <Page Component={User_form} permissions={['create_user']} /> },
                    { path: 'user/detail/:id', element: <Page Component={User_detail} permissions={['read_user']} /> },
                    { path: 'user/update/:id', element: <Page Component={User_form} permissions={['update_user']} /> },
                    { path: 'user/profile', element: <Page Component={User_profile} permissions={[]} /> },
                    { path: 'user/delete/:id', element: <Page Component={User_delete} permissions={['delete_user']} /> },
                    { path: 'group/list', element: <Page Component={Group_list} permissions={['read_group']} /> },
                    { path: 'group/report', element: <Page Component={Group_report} permissions={['report_group']} /> },
                    { path: 'group/create', element: <Page Component={Group_form} permissions={['create_group']} /> },
                    { path: 'group/detail/:id', element: <Page Component={Group_detail} permissions={['read_group']} /> },
                    { path: 'group/update/:id', element: <Page Component={Group_form} permissions={['update_group']} /> },
                    { path: 'group/delete/:id', element: <Page Component={Group_delete} permissions={['delete_group']} /> },
                    { path: 'archivo/list', element: <Page Component={Archivo_list} permissions={['read_archivo']} /> },
                    { path: 'archivo/report', element: <Page Component={Archivo_report} permissions={['report_archivo']} /> },
                    { path: 'archivo/create', element: <Page Component={Archivo_form} permissions={['create_archivo']} /> },
                    { path: 'archivo/detail/:id', element: <Page Component={Archivo_detail} permissions={['read_archivo']} /> },
                    { path: 'archivo/update/:id', element: <Page Component={Archivo_form} permissions={['update_archivo']} /> },
                    { path: 'archivo/delete/:id', element: <Page Component={Archivo_delete} permissions={['delete_archivo']} /> },
                    { path: 'paciente/list', element: <Page Component={Paciente_list} permissions={['read_paciente']} /> },
                    { path: 'paciente/report', element: <Page Component={Paciente_report} permissions={['report_paciente']} /> },
                    { path: 'paciente/create', element: <Page Component={Paciente_form} permissions={['create_paciente']} /> },
                    { path: 'paciente/detail/:id', element: <Page Component={Paciente_detail} permissions={['read_paciente']} /> },
                    { path: 'paciente/update/:id', element: <Page Component={Paciente_form} permissions={['update_paciente']} /> },
                    { path: 'paciente/delete/:id', element: <Page Component={Paciente_delete} permissions={['delete_paciente']} /> },
                    { path: 'municipio/list', element: <Page Component={Municipio_list} permissions={['read_municipio']} /> },
                    { path: 'municipio/report', element: <Page Component={Municipio_report} permissions={['report_municipio']} /> },
                    { path: 'municipio/create', element: <Page Component={Municipio_form} permissions={['create_municipio']} /> },
                    { path: 'municipio/detail/:id', element: <Page Component={Municipio_detail} permissions={['read_municipio']} /> },
                    { path: 'municipio/update/:id', element: <Page Component={Municipio_form} permissions={['update_municipio']} /> },
                    { path: 'municipio/delete/:id', element: <Page Component={Municipio_delete} permissions={['delete_municipio']} /> },

                    { path: 'laboratorio/list', element: <Page Component={laboratorio_list} permissions={['read_laboratorio']} /> },
                    { path: 'laboratorio/report', element: <Page Component={laboratorio_report} permissions={['report_laboratorio']} /> },
                    { path: 'laboratorio/create', element: <Page Component={laboratorio_form} permissions={['create_laboratorio']} /> },
                    { path: 'laboratorio/detail/:id', element: <Page Component={laboratorio_detail} permissions={['read_laboratorio']} /> },
                    { path: 'laboratorio/update/:id', element: <Page Component={laboratorio_form} permissions={['update_laboratorio']} /> },
                    { path: 'laboratorio/delete/:id', element: <Page Component={laboratorio_delete} permissions={['delete_laboratorio']} /> },
                    { path: 'municipio/list', element: <Page Component={Municipio_list} permissions={['read_municipio']} /> },
                    { path: 'municipio/report', element: <Page Component={Municipio_report} permissions={['report_municipio']} /> },
                    { path: 'municipio/create', element: <Page Component={Municipio_form} permissions={['create_municipio']} /> },
                    { path: 'municipio/detail/:id', element: <Page Component={Municipio_detail} permissions={['read_municipio']} /> },
                    { path: 'municipio/update/:id', element: <Page Component={Municipio_form} permissions={['update_municipio']} /> },
                    { path: 'municipio/delete/:id', element: <Page Component={Municipio_delete} permissions={['delete_municipio']} /> },
                    { path: 'enfermedad/list', element: <Page Component={Enfermedad_list} permissions={['read_enfermedad']} /> },
                    { path: 'enfermedad/report', element: <Page Component={Enfermedad_report} permissions={['report_enfermedad']} /> },
                    { path: 'enfermedad/create', element: <Page Component={Enfermedad_form} permissions={['create_enfermedad']} /> },
                    { path: 'enfermedad/detail/:id', element: <Page Component={Enfermedad_detail} permissions={['read_enfermedad']} /> },
                    { path: 'enfermedad/update/:id', element: <Page Component={Enfermedad_form} permissions={['update_enfermedad']} /> },
                    { path: 'enfermedad/delete/:id', element: <Page Component={Enfermedad_delete} permissions={['delete_enfermedad']} /> },
                    { path: 'enfermedad/list', element: <Page Component={Enfermedad_list} permissions={['read_enfermedad']} /> },
                    { path: 'enfermedad/report', element: <Page Component={Enfermedad_report} permissions={['report_enfermedad']} /> },
                    { path: 'enfermedad/create', element: <Page Component={Enfermedad_form} permissions={['create_enfermedad']} /> },
                    { path: 'enfermedad/detail/:id', element: <Page Component={Enfermedad_detail} permissions={['read_enfermedad']} /> },
                    { path: 'enfermedad/update/:id', element: <Page Component={Enfermedad_form} permissions={['update_enfermedad']} /> },
                    { path: 'enfermedad/delete/:id', element: <Page Component={Enfermedad_delete} permissions={['delete_enfermedad']} /> },
                    { path: 'sintomas/list', element: <Page Component={Sintomas_list} permissions={['read_sintomas']} /> },
                    { path: 'sintomas/report', element: <Page Component={Sintomas_report} permissions={['report_sintomas']} /> },
                    { path: 'sintomas/create', element: <Page Component={Sintomas_form} permissions={['create_sintomas']} /> },
                    { path: 'sintomas/detail/:id', element: <Page Component={Sintomas_detail} permissions={['read_sintomas']} /> },
                    { path: 'sintomas/update/:id', element: <Page Component={Sintomas_form} permissions={['update_sintomas']} /> },
                    { path: 'sintomas/delete/:id', element: <Page Component={Sintomas_delete} permissions={['delete_sintomas']} /> },
                    { path: 'seguro_de_salud/list', element: <Page Component={Seguro_de_salud_list} permissions={['read_seguro_de_salud']} /> },
                    { path: 'seguro_de_salud/report', element: <Page Component={Seguro_de_salud_report} permissions={['report_seguro_de_salud']} /> },
                    { path: 'seguro_de_salud/create', element: <Page Component={Seguro_de_salud_form} permissions={['create_seguro_de_salud']} /> },
                    { path: 'seguro_de_salud/detail/:id', element: <Page Component={Seguro_de_salud_detail} permissions={['read_seguro_de_salud']} /> },
                    { path: 'seguro_de_salud/update/:id', element: <Page Component={Seguro_de_salud_form} permissions={['update_seguro_de_salud']} /> },
                    { path: 'seguro_de_salud/delete/:id', element: <Page Component={Seguro_de_salud_delete} permissions={['delete_seguro_de_salud']} /> },
                    { path: 'caso/list', element: <Page Component={Caso_list} permissions={['read_caso']} /> },
                    { path: 'caso/report', element: <Page Component={Caso_report} permissions={['report_caso']} /> },
                    { path: 'caso/create', element: <Page Component={Caso_form} permissions={['create_caso']} /> },
                    { path: 'caso/detail/:id', element: <Page Component={Caso_detail} permissions={['read_caso']} /> },
                    { path: 'caso/update/:id', element: <Page Component={Caso_form} permissions={['update_caso']} /> },
                    { path: 'caso/delete/:id', element: <Page Component={Caso_delete} permissions={['delete_caso']} /> },
                    { path: 'hospital/list', element: <Page Component={Hospital_list} permissions={['read_hospital']} /> },
                    { path: 'hospital/report', element: <Page Component={Hospital_report} permissions={['report_hospital']} /> },
                    { path: 'hospital/create', element: <Page Component={Hospital_form} permissions={['create_hospital']} /> },
                    { path: 'hospital/detail/:id', element: <Page Component={Hospital_detail} permissions={['read_hospital']} /> },
                    { path: 'hospital/update/:id', element: <Page Component={Hospital_form} permissions={['update_hospital']} /> },
                    { path: 'hospital/delete/:id', element: <Page Component={Hospital_delete} permissions={['delete_hospital']} /> },
                    { path: 'caso/list', element: <Page Component={Caso_list} permissions={['read_caso']} /> },
                    { path: 'caso/report', element: <Page Component={Caso_report} permissions={['report_caso']} /> },
                    { path: 'caso/create', element: <Page Component={Caso_form} permissions={['create_caso']} /> },
                    { path: 'caso/detail/:id', element: <Page Component={Caso_detail} permissions={['read_caso']} /> },
                    { path: 'caso/update/:id', element: <Page Component={Caso_form} permissions={['update_caso']} /> },
                    { path: 'caso/delete/:id', element: <Page Component={Caso_delete} permissions={['delete_caso']} /> },
                    { path: 'sintomas_por_ficha_y_enfermedad/list', element: <Page Component={Sintomas_por_ficha_y_enfermedad_list} permissions={['read_sintomas_por_ficha_y_enfermedad']} /> },
                    { path: 'sintomas_por_ficha_y_enfermedad/report', element: <Page Component={Sintomas_por_ficha_y_enfermedad_report} permissions={['report_sintomas_por_ficha_y_enfermedad']} /> },
                    { path: 'sintomas_por_ficha_y_enfermedad/create', element: <Page Component={Sintomas_por_ficha_y_enfermedad_form} permissions={['create_sintomas_por_ficha_y_enfermedad']} /> },
                    { path: 'sintomas_por_ficha_y_enfermedad/detail/:id', element: <Page Component={Sintomas_por_ficha_y_enfermedad_detail} permissions={['read_sintomas_por_ficha_y_enfermedad']} /> },
                    { path: 'sintomas_por_ficha_y_enfermedad/update/:id', element: <Page Component={Sintomas_por_ficha_y_enfermedad_form} permissions={['update_sintomas_por_ficha_y_enfermedad']} /> },
                    { path: 'sintomas_por_ficha_y_enfermedad/delete/:id', element: <Page Component={Sintomas_por_ficha_y_enfermedad_delete} permissions={['delete_sintomas_por_ficha_y_enfermedad']} /> },
                    { path: 'direccion/list', element: <Page Component={Direccion_list} permissions={['read_direccion']} /> },
                    { path: 'direccion/report', element: <Page Component={Direccion_report} permissions={['report_direccion']} /> },
                    { path: 'direccion/create', element: <Page Component={Direccion_form} permissions={['create_direccion']} /> },
                    { path: 'direccion/detail/:id', element: <Page Component={Direccion_detail} permissions={['read_direccion']} /> },
                    { path: 'direccion/update/:id', element: <Page Component={Direccion_form} permissions={['update_direccion']} /> },
                    { path: 'direccion/delete/:id', element: <Page Component={Direccion_delete} permissions={['delete_direccion']} /> },
                    { path: 'datos_de_embarazo/list', element: <Page Component={Datos_de_embarazo_list} permissions={['read_datos_de_embarazo']} /> },
                    { path: 'datos_de_embarazo/report', element: <Page Component={Datos_de_embarazo_report} permissions={['report_datos_de_embarazo']} /> },
                    { path: 'datos_de_embarazo/create', element: <Page Component={Datos_de_embarazo_form} permissions={['create_datos_de_embarazo']} /> },
                    { path: 'datos_de_embarazo/detail/:id', element: <Page Component={Datos_de_embarazo_detail} permissions={['read_datos_de_embarazo']} /> },
                    { path: 'datos_de_embarazo/update/:id', element: <Page Component={Datos_de_embarazo_form} permissions={['update_datos_de_embarazo']} /> },
                    { path: 'datos_de_embarazo/delete/:id', element: <Page Component={Datos_de_embarazo_delete} permissions={['delete_datos_de_embarazo']} /> },
                    { path: 'hospitalizacion/list', element: <Page Component={Hospitalizacion_list} permissions={['read_hospitalizacion']} /> },
                    { path: 'hospitalizacion/report', element: <Page Component={Hospitalizacion_report} permissions={['report_hospitalizacion']} /> },
                    { path: 'hospitalizacion/create', element: <Page Component={Hospitalizacion_form} permissions={['create_hospitalizacion']} /> },
                    { path: 'hospitalizacion/detail/:id', element: <Page Component={Hospitalizacion_detail} permissions={['read_hospitalizacion']} /> },
                    { path: 'hospitalizacion/update/:id', element: <Page Component={Hospitalizacion_form} permissions={['update_hospitalizacion']} /> },
                    { path: 'hospitalizacion/delete/:id', element: <Page Component={Hospitalizacion_delete} permissions={['delete_hospitalizacion']} /> },
                    { path: 'alta_hospitalitaria/list', element: <Page Component={Alta_hospitalitaria_list} permissions={['read_alta_hospitalitaria']} /> },
                    { path: 'alta_hospitalitaria/report', element: <Page Component={Alta_hospitalitaria_report} permissions={['report_alta_hospitalitaria']} /> },
                    { path: 'alta_hospitalitaria/create', element: <Page Component={Alta_hospitalitaria_form} permissions={['create_alta_hospitalitaria']} /> },
                    { path: 'alta_hospitalitaria/detail/:id', element: <Page Component={Alta_hospitalitaria_detail} permissions={['read_alta_hospitalitaria']} /> },
                    { path: 'alta_hospitalitaria/update/:id', element: <Page Component={Alta_hospitalitaria_form} permissions={['update_alta_hospitalitaria']} /> },
                    { path: 'alta_hospitalitaria/delete/:id', element: <Page Component={Alta_hospitalitaria_delete} permissions={['delete_alta_hospitalitaria']} /> },
                    { path: 'seguro_del_paciente/list', element: <Page Component={Seguro_del_paciente_list} permissions={['read_seguro_del_paciente']} /> },
                    { path: 'seguro_del_paciente/report', element: <Page Component={Seguro_del_paciente_report} permissions={['report_seguro_del_paciente']} /> },
                    { path: 'seguro_del_paciente/create', element: <Page Component={Seguro_del_paciente_form} permissions={['create_seguro_del_paciente']} /> },
                    { path: 'seguro_del_paciente/detail/:id', element: <Page Component={Seguro_del_paciente_detail} permissions={['read_seguro_del_paciente']} /> },
                    { path: 'seguro_del_paciente/update/:id', element: <Page Component={Seguro_del_paciente_form} permissions={['update_seguro_del_paciente']} /> },
                    { path: 'seguro_del_paciente/delete/:id', element: <Page Component={Seguro_del_paciente_delete} permissions={['delete_seguro_del_paciente']} /> },
                    //router
                ]
            },
        ]
    }
]
const router = createBrowserRouter([
    {
        element: <App />,
        children: [
            ...publicRoutes,
            ...privateRoutes,
            { path: "*", element: <Suspense fallback={<Loading />}><NotFound /></Suspense> }
        ],
    },
]);
export default router;