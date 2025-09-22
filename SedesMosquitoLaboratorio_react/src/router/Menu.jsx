export var navigation = [
    { name: 'Dashboard', icon: "HomeIcon", href: '/dashboard' },
    {
        name: 'laboratorio',
        icon: 'PaintBrushIcon',
        permissions: [],
        children: [
            { name: 'laboratorio', href: 'laboratorio/list', icon: 'MagnifyingGlassIcon', permissions: ['read_laboratorio'] },
            //childrenlaboratorio
        ],
    },
    {
        name: 'Fichas de chika',
        icon: 'DocumentTextIcon',
        permissions: [],
        children: [
            { name: 'Archivo', href: 'archivo/list', icon: 'DocumentTextIcon', permissions: ['read_archivo'] },
            { name: 'Caso', href: 'caso/list', icon: 'DocumentChartBarIcon', permissions: ['read_caso'] },
            { name: 'Hospital', href: 'hospital/list', icon: 'SparklesIcon', permissions: ['read_hospital'] },
            
            { name: 'Sintomas por ficha y enfermedad', href: 'sintomas_por_ficha_y_enfermedad/list', icon: 'SparklesIcon', permissions: ['read_sintomas_por_ficha_y_enfermedad'] },
            { name: 'Hospitalizacion', href: 'hospitalizacion/list', icon: 'EyeDropperIcon', permissions: ['read_hospitalizacion'] },
            //childrenFichas de chika
        ],
    },
    {
        name: 'Pacientes',
        icon: 'UserGroupIcon',
        permissions: [],
        children: [
            { name: 'Paciente', href: 'paciente/list', icon: 'UserIcon', permissions: ['read_paciente'] },
            { name: 'Enfermedad', href: 'enfermedad/list', icon: 'SparklesIcon', permissions: ['read_enfermedad'] },
            { name: 'Sintomas', href: 'sintomas/list', icon: 'ShieldExclamationIcon', permissions: ['read_sintomas'] },
            { name: 'Seguro de salud', href: 'seguro_de_salud/list', icon: 'SparklesIcon', permissions: ['read_seguro_de_salud'] },
            { name: 'Direccion', href: 'direccion/list', icon: 'HomeModernIcon', permissions: ['read_direccion'] },
            { name: 'Datos de embarazo', href: 'datos_de_embarazo/list', icon: 'IdentificationIcon', permissions: ['read_datos_de_embarazo'] },
            { name: 'Alta hospitalitaria', href: 'alta_hospitalitaria/list', icon: 'PresentationChartLineIcon', permissions: ['read_alta_hospitalitaria'] },
            { name: 'Seguro del paciente', href: 'seguro_del_paciente/list', icon: 'EnvelopeIcon', permissions: ['read_seguro_del_paciente'] },
            //childrenPacientes
        ],
    },
    {
        name: 'Municipio',
        icon: 'GlobeAmericasIcon',
        permissions: [],
        children: [
            { name: 'Municipio', href: 'municipio/list', icon: 'GlobeAmericasIcon', permissions: ['read_municipio'] },
           
            //childrenMunicipio
        ],
    },
    //sectionMenu
]
export var adminNavigation = [
    {
        name: 'Gestion de Usuarios',
        icon: "UsersIcon",
        permissions: [],
        children: [
            { name: 'Usuarios', href: 'user/list', icon: "UserIcon", permissions: ["read_user"] },
            { name: 'Grupos/Permisos', href: 'group/list', icon: "KeyIcon", permissions: ["read_group"] },
        ],
    },
]
//Llenar Permisos
navigation.forEach(element => {
    if (element.children) {
        var permissions = [];
        element.children.forEach(element2 => {
            permissions.push(element2.permissions);
        });
        element.permissions = permissions;
    }
});
adminNavigation.forEach(element => {
    if (element.children) {
        var permissions = [];
        element.children.forEach(element2 => {
            permissions.push(element2.permissions);
        });
        element.permissions = permissions;
    }
});