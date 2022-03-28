import { ItemData } from "./pids";

export const dataPFD: ItemData[] = [
    {
        label: 'PFD General',
        url: "/exportPlanos/pfd.html"
    },
    {
        label: 'Operaciones Planta',
        items: [
            {
                label: 'Chancado Primario',
                items: [
                    {
                        label: 'Chancado',
                        items: [
                            {
                                label: '25635-220-M5-0370-01004-R5 2020',
                                url: '/exportPlanos/pfd1-1.html'
                            },
                            {
                                label: '25800-220-M5-0230-00101[001]',
                                url: '/exportPlanos/pfd1-2.html',
                            }
                        ]
                    },
                ]
            },
            {
                label: 'Molienda',
                items: [
                    {
                        label: 'Molienda',
                        items: [
                            {
                                label: '25800-220-M5-0310-00101[001]',
                                url: '/exportPlanos/pfd2-1.html',
                            },
                            {
                                label: '25800-220-M5-0310-00102[001]',
                                url: '/exportPlanos/pfd2-2.html',
                            },
                        ],

                    },
                    {
                        label: 'Chancado Pebbless',
                        items: [
                            {
                                label: '25800-220-M5-0320-00101[001]',
                                url: '/exportPlanos/pfd3-1.html',
                            },

                        ]
                    },

                ]
            }, {
                label: 'Flotación y Molienda',
                items: [{
                    label: 'Flotación Selectiva',
                    items: [
                        {
                            label: '25800-220-M5-0370-00101[001]',
                            url: '/exportPlanos/pfd6-1.html',
                        },
                        {
                            label: '25800-220-M5-0370-00103[001]',
                            url: '/exportPlanos/pfd6-2.html',
                        },

                    ]
                }, {
                    label: 'Flotación y Remolienda',
                    items: [
                        {
                            label: '25800-220-M5-0330-00101',
                            url: '/exportPlanos/pfd4-1.html',
                        },
                        {
                            label: '25800-220-M5-0330-00104[001]',
                            url: '/exportPlanos/pfd4-2.html',
                        },
                        {
                            label: '25800-220-M5-0330-00105[001]',
                            url: '/exportPlanos/pfd4-3.html',
                        },
                        {
                            label: '25800-220-M5-0330-00106[001]',
                            url: '/exportPlanos/pfd4-4.html',
                        },
                    ]
                },]
            }, {
                label: 'Espesador',
                items: [
                    {
                        label: 'Espesamiento Bulk y Cobre',
                        items: [
                            {
                                label: '25800-220-M5-0340-00101[001]',
                                url: '/exportPlanos/pfd5-1.html',
                            },

                        ]
                    },
                ]
            }],
    },
    {
        label: 'Transporte de Fluido',
        items: [
            {
                label: 'Transporte de Concentrado',
                items: [{
                    label: 'Transporte de Concentrado',
                    url: '/exportPlanos/pfds/compilados/transporte_concentrado/index.html'
                }]
            },
            {
                label: 'Transporte de Agua',
                items: [{
                    label: 'Compensación de Agua',
                    url: '/exportPlanos/pfds/compilados/compensacion_agua/index.html'
                }]
            }
        ]
    },

    {
        label: 'Deposito Relaves',
        items: [
            {
                label: 'Deposito Relaves',
                items: [

                    {
                        label: 'Sistema de Recuperación de Agua',
                        url: '/exportPlanos/pfds/compilados/agua_superior/index.html'
                    },
                    {
                        label: 'Sistema de Transporte de Relave',
                        url: '/exportPlanos/pfds/compilados/agua_inferior/index.html'
                    }
                  
                ]
            },
        ]
    },
    {
        label: 'Operaciones Puerto',
        items: [{
            label: 'Filtrado',
            items: [
                {
                    label: '143256-DW-0500-F-101 - 2001B-PFD-0500-F-00101',
                    url: '/exportPlanos/pfd8-1.html',
                },
                {
                    label: '143256-DW-0500-F-102 - 2001B-PFD-0500-F-00102',
                    url: '/exportPlanos/pfd8-2.html',
                },

            ]
        },]
    },
    {
        label: 'Desaladora',
        items: [{
            label: 'Planta Desaladora',
            items: [
                {
                    label: 'Captación de Agua',
                    url: '/exportPlanos/pfds/compilados/captacion_agua/index.html'
                },
               /* {
                    label: 'Captación de Agua de Mar',
                    url: '/exportPlanos/unity/CaptacionAguaMar/index.html'
                }*/
                {
                    label: 'Sistema de Pre-Tratamiento',
                    url: '/exportPlanos/pfds/compilados/pre_tratamiento/index.html'
                },
                {
                    label: 'Sistema de Tratamiento de Lodos',
                    url: '/exportPlanos/pfds/compilados/tratamiento_lodos/index.html'
                },
                {
                    label: 'Sistema de Post-Tratamiento',
                    url: '/exportPlanos/pfds/compilados/post_tratamiento/index.html'
                },
                {
                    label: 'Sistema SWRO',
                    url: '/exportPlanos/pfds/compilados/swro/index.html'
                },

            ]
        }]
    },

];