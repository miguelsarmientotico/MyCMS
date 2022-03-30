import { ItemData } from "./pids";

export const dataPFD: ItemData[] = [

    {
        label: 'Planta Concentradora',
        items: [
            {
                label: 'General',
                url: '/compilados/planta-concentradora/index.html',
            },
            {
                label: 'Transporte Acopio y Recuperación de Mineral Grueso',
                url: '/compilados/acopio-y-recuperacion-de-mineral-grueso/index.html',
            },
            {
                label: 'Molienda',
                url: '/compilados/molienda/index.html',
            },
            {
                label: 'Flotación',
                url: '/compilados/flotacion/index.html',
            },
            {
                label: 'Reactivos',
                url: '/compilados/reactivos/index.html',
            },
        ]
    },
    {
        label: 'Sistema de Agua Recuperada',
        items: [
            {
                label: 'General',
                url: '/compilados/sistema-rar/index.html',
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
                        url: '/planos_interactivos/pfds/aguamar',
                    },
                ]
            },
            {
                label: 'Planta Pre-Tratamiento',
                items: [
                    {
                        label: 'CIRCUITO DE PRETRATAMIENTO',
                        url: '/planos_interactivos/pfds/cirpretratamiento',
                    },
                    {
                        label: 'DIAGRAMA PFD SISTEMA FAD',
                        url: '/planos_interactivos/pfds/sistemafad',
                    },
                    {
                        label: 'TRATAMIENTO DE LODOS',
                        url: '/planos_interactivos/pfds/tratlodos',
                    },
                ]
            },
            {
                label: 'Planta Desalinizadora',
                items: [
                    {
                        label: 'CIRCUITO DE OPERACIÓN DE SWRO',
                        url: '/planos_interactivos/pfds/ciroperaswro',
                    },
                    {
                        label: 'SUMIDERO Y RECHAZO DE SALMUERA',
                        url: '/planos_interactivos/pfds/sumideroyrechazodesalmuera',
                    },
                  
                ]
            },
            {
                label: 'Planta Post-Tratamiento',
                items: [
                    {
                        label: 'CIRCUITO DE OPERACIÓN DE POST TRATAMIENTO',
                        url: '/planos_interactivos/pfds/ciroperaposttratamiento',
                    },
                    {
                        label: 'DIAGRAMA PFD ETAPA DE POST-TRATAMIENTO',
                        url: '/planos_interactivos/pfds/etapaposttratamiento',
                    },
                  
                ]
            },
            {
                label: 'Dosificación Quimica',
                items: [
                    {
                        label: 'CÍTRICO-ÁCIDO SULFÚRICO',
                        url: '/planos_interactivos/pfds/ciacidosulfurico',
                    },
                    {
                        label: 'DIAGRAMA PFD DOSIFICACIÓN BIOCIDA-SMBS-HIDROXIDO DE SODIO',
                        url: '/planos_interactivos/pfds/dosibiossodio',
                    },
                    {
                        label: 'DIAGRAMA PFD DOSIFICACIÓN DE CLORURO FÉRRICO – ANTIINCRUSTANTE – INHIBIDOR DE CORROSIÓN',
                        url: '/planos_interactivos/pfds/dosicloruroferrerico',
                    },
                    {
                        label: 'HIPOCLORITO DE SODIO',
                        url: '/planos_interactivos/pfds/hipocloritosodio',
                    },
                  
                ]
            },
        ]
    }


];