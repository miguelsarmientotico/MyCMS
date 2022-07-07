import { ItemData } from "./pids";

export const dataPFD: ItemData[] = [

    {
        label: 'Planta Concentradora',
        items: [
            {
                label: 'Transporte Acopio y Recuperación de Mineral Grueso',
                items: [
                    {
                        label: 'Diagrama Acopio y Recuperación de Mineral Grueso',
                        url: '/planos_interactivos/pfds/diagrama_acopio/index.html',
                    },
                    {
                        label: 'Diagrama Balance General de Agua',
                        url: '/planos_interactivos/pfds/diagrama_balAgua/index.html',
                    },
                ]
            },
            {
                label: 'Molienda',
                items: [
                    {
                        label: 'Diagrama Molienda y Retorno De Pebbles',
                        url: '/planos_interactivos/pfds/diagrama_moliendapebbles/index.html',
                    },

                ]
            },
            {
                label: 'Flotación',
                items: [
                    {
                        label: 'Diagrama Flotación Primaria',
                        url: '/planos_interactivos/pfds/diagrama_flotprimaria/index.html',
                    },

                ]
            },
            {
                label: 'Reactivos',
                items: [
                    {
                        label: 'Diagrama Colector Primario',
                        url: '/planos_interactivos/pfds/diagrama_colecprimario/index.html',
                    },
                    {
                        label: 'Diagrama Colector Secundario',
                        url: '/planos_interactivos/pfds/diagrama_colecsecundario/index.html',
                    },
                    {
                        label: 'Diagrama Diesel',
                        url: '/planos_interactivos/pfds/diagrama_diesel/index.html',
                    },
                    {
                        label: 'Diagrama Espumante (TEBMIBC)',
                        url: '/planos_interactivos/pfds/diagrama_espumante_tebmi/index.html',
                    },
                    {
                        label: 'Diagrama Espumante',
                        url: '/planos_interactivos/pfds/diagrama_espumante/index.html',
                    },
                    {
                        label: 'Diagrama Planta de Cal',
                        url: '/planos_interactivos/pfds/diagrama_plantacal/index.html',
                    },

                ]
            },
            {
                label: 'Servicios Auxiliares',
                items: [
                    {
                        label: 'Diagrama Aire de Instrumentación',
                        url: '/planos_interactivos/pfds/diagrama_aire/index.html',
                    },
                    {
                        label: 'Diagrama Balance General de Agua',
                        url: '/planos_interactivos/pfds/diagrama_etapaagua/index.html',
                    }
                ]
            },



        ]
    },
    {
        label: 'Sistema de Agua Recuperada',
        items: [
            {
                label: 'Repotenciamiento de Agua Recuperada',
                items: [
                    {
                        label: 'Diagrama Repotenciamiento de Agua Recuperada',
                        url: '/planos_interactivos/pfds/diagrama_repAgua/index.html',
                    },
                    {
                        label: 'Sistema de Impulsión de Agua Recuperada Estación de Recirculación (ER1)',
                        url: '/planos_interactivos/pfds/estacion_recirculacion_er1/index.html',
                    },
                    {
                        label: 'Sistema de Impulsión de Agua Recuperada Estación de Recirculación (ER2)',
                        url: '/planos_interactivos/pfds/estacion_recirculacion_er2/index.html',
                    },
                    {
                        label: 'DIAGRAMA ETAPA DE GENERAL RAR',
                        url: '/planos_interactivos/pfds/diagrama_general_rar/index.html',
                    }
                ]
            },
        
        ]
    },
    {
        label: 'Planta Desalinizadora',
        items: [
            {
                label: 'Captación y Descarga de Agua de Mar',
                items: [
                    {
                        label: 'DIAGRAMA PFD ETAPA DE CAPTACIÓN DE AGUA DE MAR',
                        url: '/planos_interactivos/pfds/aguamar/index.html',
                    },
                ]
            },
            {
                label: 'Planta Pre-Tratamiento',
                items: [
                    {
                        label: 'CIRCUITO DE PRETRATAMIENTO',
                        url: '/planos_interactivos/pfds/cirpretratamiento/index.html',
                    },
                    {
                        label: 'DIAGRAMA PFD SISTEMA FAD',
                        url: '/planos_interactivos/pfds/sistemafad/index.html',
                    },
                    {
                        label: 'TRATAMIENTO DE LODOS',
                        url: '/planos_interactivos/pfds/tratlodos/index.html',
                    },
                ]
            },
            {
                label: 'Planta Desalinizadora',
                items: [
                    {
                        label: 'CIRCUITO DE OPERACIÓN DE SWRO',
                        url: '/planos_interactivos/pfds/ciroperaswro/index.html',
                    },
                    {
                        label: 'SUMIDERO Y RECHAZO DE SALMUERA',
                        url: '/planos_interactivos/pfds/sumideroyrechazodesalmuera/index.html',
                    },

                ]
            },
            {
                label: 'Planta Post-Tratamiento',
                items: [
                    {
                        label: 'CIRCUITO DE OPERACIÓN DE POST TRATAMIENTO',
                        url: '/planos_interactivos/pfds/ciroperaposttratamiento/index.html',
                    },
                    {
                        label: 'DIAGRAMA PFD ETAPA DE POST-TRATAMIENTO',
                        url: '/planos_interactivos/pfds/etapaposttratamiento/index.html',
                    },

                ]
            },
            {
                label: 'Dosificación Quimica',
                items: [
                    {
                        label: 'CÍTRICO-ÁCIDO SULFÚRICO',
                        url: '/planos_interactivos/pfds/ciacidosulfurico/index.html',
                    },
                    {
                        label: 'DIAGRAMA PFD DOSIFICACIÓN BIOCIDA-SMBS-HIDROXIDO DE SODIO',
                        url: '/planos_interactivos/pfds/dosibiossodio/index.html',
                    },
                    {
                        label: 'DIAGRAMA PFD DOSIFICACIÓN DE CLORURO FÉRRICO – ANTIINCRUSTANTE – INHIBIDOR DE CORROSIÓN',
                        url: '/planos_interactivos/pfds/dosicloruroferrerico/index.html',
                    },
                    {
                        label: 'HIPOCLORITO DE SODIO',
                        url: '/planos_interactivos/pfds/hipocloritosodio/index.html',
                    },

                ]
            },
        ]
    }


];