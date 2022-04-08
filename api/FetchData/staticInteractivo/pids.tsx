export interface ItemData {
    label?: string;
    url?: string;
    items?: ItemData[];
}
export const dataPID: ItemData[] = [
    {
        label: 'Operaciones Planta',
        items: [
            {
                label: 'Chancado Primario',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/chancado_primario_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/chancado_primario_enclavamiento/index.html"

                    },
                    {
                        label: 'Lazos de Control',
                        url: "/exportPlanos/pids/chancado_primario_lazo/index.html"

                    }
                ],

            },
            {
                label: 'Molienda',
                items: [
                    {
                        label: 'Molienda',
                        items: [
                            {
                                label: 'Alarmas',
                                url: "/exportPlanos/pids/molienda_alarma/index.html"

                            },
                            {
                                label: 'Enclavamientos',
                                url: "/exportPlanos/pids/molienda_enclavamiento/index.html"

                            },
                            {
                                label: 'Lazos de Control',
                                url: "/exportPlanos/pids/molienda_lazo/index.html"

                            }
                        ]
                    },
                    {
                        label: 'Chancado Pebbles',
                        items: [
                            {
                                label: 'Alarmas',
                                url: "/exportPlanos/pids/chancado_pebbles_alarma/index.html"

                            },
                            {
                                label: 'Enclavamientos',
                                url: "/exportPlanos/pids/chancado_pebbles_enclavamiento/index.html"

                            },
                            {
                                label: 'Lazos de Control',
                                url: "/exportPlanos/pids/chancado_pebbles_lazo/index.html"

                            }
                        ]
                    }
                ]
            },
            {
                label: 'Flotación Colectiva y Selectiva',
                items: [
                    {
                        label: 'Flotación Colectiva',
                        items: [
                            {
                                label: 'Alarmas',
                                url: "/exportPlanos/pids/flotacion_colectiva_alarma/index.html"

                            },
                            {
                                label: 'Enclavamientos',
                                url: "/exportPlanos/pids/flotacion_colectiva_enclavamiento/index.html"

                            },
                            {
                                label: 'Lazos de Control',
                                url: "/exportPlanos/pids/flotacion_colectiva_lazo/index.html"

                            }
                        ]
                    },
                    {
                        label: 'Flotación Selectiva',
                        items: [
                            {
                                label: 'Alarmas',
                                url: "/exportPlanos/pids/flotacion_selectiva_alarma/index.html"

                            },
                            {
                                label: 'Enclavamientos',
                                url: "/exportPlanos/pids/flotacion_selectiva_enclavamiento/index.html"

                            },
                            {
                                label: 'Lazos de Control',
                                url: "/exportPlanos/pids/flotacion_selectiva_lazo/index.html"
                            }

                        ]
                    }
                ]
            },
            {
                label: 'Espesadores',
                items: [
                    {
                        label: 'Espesadores de Concentrado',
                        items: [
                            {
                                label: 'Alarmas',
                                url: "/exportPlanos/pids/espesadores_concentrado_alarma/index.html"

                            },
                            {
                                label: 'Enclavamientos',
                                url: "/exportPlanos/pids/espesadores_concentrado_enclavamiento/index.html"

                            },
                            {
                                label: 'Lazos de Control',
                                url: "/exportPlanos/pids/espesadores_concentrado_lazo/index.html"

                            }
                        ]
                    },
                    {
                        label: 'Espesadores de Relaves',
                        items: [
                            {
                                label: 'Alarmas',
                                url: "/exportPlanos/pids/espesadores_relaves_alarma/index.html"

                            },
                            {
                                label: 'Enclavamientos',
                                url: "/exportPlanos/pids/espesadores_relaves_enclavamiento/index.html"

                            },
                            {
                                label: 'Lazos de Control',
                                url: "/exportPlanos/pids/espesadores_relaves_lazo/index.html"

                            }
                        ]
                    }
                ]
            },
        ]
    },
    {
        label: 'Transporte de Fluido',
        items: [
            {
                label: 'Transporte de Concentrado',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/transporte_concentrado_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/transporte_concentrado_enclavamiento/index.html"

                    },
                    {
                        label: 'Lazos de Control',
                        url: "/exportPlanos/pids/transporte_concentrado_lazo/index.html"

                    }
                ]
            },
            {
                label: 'Transporte de Agua',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/transporte_agua_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/transporte_agua_enclavamiento/index.html"

                    },
                    {
                        label: 'Lazos de Control',
                        url: "/exportPlanos/pids/transporte_agua_lazo/index.html"

                    }
                ]
            }
        ]
    },
    {
        label: 'Depósito Relaves',
        items: [
            {
                label: 'Depósito Relaves',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/relaves_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/relaves_enclavamiento/index.html"

                    },
                    {
                        label: 'Lazos de Control',
                        url: "/exportPlanos/pids/relaves_lazo/index.html"

                    }
                ]
            },
        ]
    },
    {
        label: 'Operaciones Puerto',
        items: [
            {
                label: 'Filtrado',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/filtrado_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/filtrado_enclavamiento/index.html"

                    },
                    {
                        label: 'Lazos de Control',
                        url: "/exportPlanos/pids/filtrado_lazo/index.html"

                    }
                ]
            },
            {
                label: 'Espesador',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/espesador_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/espesador_enclavamiento/index.html"

                    },
                ]
            },
            {
                label: 'Embarcación',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/embarcacion_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/embarcacion_enclavamiento/index.html"

                    },
                ]
            }
        ]
    },
    {
        label: 'Desaladora',
        items: [
            {
                label: 'Planta Desaladora',
                items: [
                    {
                        label: 'Alarmas',
                        url: "/exportPlanos/pids/desaladora_alarma/index.html"

                    },
                    {
                        label: 'Enclavamientos',
                        url: "/exportPlanos/pids/desaladora_enclavamiento/index.html"

                    },
                    {
                        label: 'Lazos de Control',
                        url: "/exportPlanos/pids/desaladora_lazo/index.html"

                    }
                ]
            },
        ]
    },

];