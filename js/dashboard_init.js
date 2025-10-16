// charts_config.js

/**
 * Configurazione dei grafici per la dashboard finanziaria
 * Questo file contiene funzioni che generano configurazioni per Chart.js
 */

// Costanti per colori comuni - migliora riutilizzo e consistenza
const CHART_COLORS = {
    blue: {
        primary: 'rgba(54, 162, 235, 1)',
        background: 'rgba(54, 162, 235, 0.5)',
        light: 'rgba(54, 162, 235, 0.2)'
    },
    red: {
        primary: 'rgba(255, 99, 132, 1)',
        background: 'rgba(255, 99, 132, 0.5)',
        light: 'rgba(255, 99, 132, 0.2)'
    },
    green: {
        primary: 'rgba(75, 192, 192, 1)',
        background: 'rgba(75, 192, 192, 0.5)',
        light: 'rgba(75, 192, 192, 0.2)'
    },
    yellow: {
        primary: 'rgba(255, 206, 86, 1)',
        background: 'rgba(255, 206, 86, 0.5)',
        light: 'rgba(255, 206, 86, 0.2)'
    },
    purple: {
        primary: 'rgba(153, 102, 255, 1)',
        background: 'rgba(153, 102, 255, 0.7)',
        light: 'rgba(153, 102, 255, 0.2)'
    },
    orange: {
        primary: 'rgba(255, 159, 64, 1)',
        background: 'rgba(255, 159, 64, 0.7)',
        light: 'rgba(255, 159, 64, 0.2)'
    },
    grey: {
        primary: 'rgba(201, 203, 207, 1)',
        background: 'rgba(201, 203, 207, 0.7)',
        light: 'rgba(201, 203, 207, 0.2)'
    }
};

// Dati storici aziendali - centralizzati per evitare duplicazioni e facilitare aggiornamenti
const COMPANY_DATA = {
    years: ['2022', '2023', '2024', '2025', '2026', '2027', '2028'],
    ricavi: [7184932, 6595770, 7471433, 7471433, 7471433, 7471433, 7471433],
    ebitda: [440895, 414025, 600662, 600662, 600662, 600662, 600662],
    ebitdaMargin: [6.1, 6.3, 8.04, 8.04, 8.04, 8.04, 8.04],
    pfnEbitda: [3.51, 4.75, 2.79],
    dso: [140, 148, 145],
    dpo: [127, 142, 136],
    cicloCir: [80, 80, 111],
    irp: [65.4, 68.2, 72.61],
    roi: [9.35, 5.24, 9.66],
    roe: [34.22, 26.78, 17.05],
    ros: [3.0, 3.8, 4.8],
    immobilizzazioni: [1309225, 2244569, 1874612],
    attivoCir: [5206157, 5137291, 5611283],
    patrimonioNetto: [1142796, 1560872, 1883410],
    passivita: [5372586, 5820988, 5602485],
    cashFlowOp: [217199, 706683, 154093, 534410, 588551, 595942, 600869],
    cashFlowInv: [-247116, -1123161, 135464],
    varCassa: [-314129, 144513, -54831],
    liquidita: [317631, 462144, 407313, 541077, 862532, 1280409, 1762569],
    liquiditaRicavi: [4.4, 7.0, 5.45, 7.24, 11.54, 17.14, 23.59]
};

/**
 * Genera configurazione per il grafico Trend Ricavi/EBITDA
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getTrendRicaviEbitdaData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 3),
        datasets: [
            {
                type: 'bar',
                label: 'Ricavi',
                data: COMPANY_DATA.ricavi.slice(0, 3),
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1,
                yAxisID: 'y'
            },
            {
                type: 'bar',
                label: 'EBITDA',
                data: COMPANY_DATA.ebitda.slice(0, 3),
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1,
                yAxisID: 'y'
            },
            {
                type: 'line',
                label: 'EBITDA Margin %',
                data: COMPANY_DATA.ebitdaMargin.slice(0, 3),
                borderColor: CHART_COLORS.red.primary,
                backgroundColor: CHART_COLORS.red.light,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: CHART_COLORS.red.primary,
                fill: false,
                yAxisID: 'y1'
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Trend PFN/EBITDA
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getTrendPfnEbitdaData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 3),
        datasets: [
            {
                label: 'PFN/EBITDA',
                data: COMPANY_DATA.pfnEbitda,
                borderColor: CHART_COLORS.blue.primary,
                backgroundColor: CHART_COLORS.blue.light,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: CHART_COLORS.blue.primary,
                fill: false
            },
            {
                label: 'Soglia di Sicurezza',
                data: [3, 3, 3],
                borderColor: CHART_COLORS.red.primary,
                backgroundColor: CHART_COLORS.red.light,
                borderWidth: 2,
                borderDash: [5, 5],
                pointRadius: 0,
                fill: false
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Ciclo del Circolante
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getCicloCirData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 3),
        datasets: [
            {
                label: 'DSO (Giorni Crediti)',
                data: COMPANY_DATA.dso,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: 'DPO (Giorni Debiti)',
                data: COMPANY_DATA.dpo,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            },
            {
                label: 'Ciclo del Circolante',
                data: COMPANY_DATA.cicloCir,
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Indice di Rischio Ponderato (IRP)
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getIRPData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 3),
        datasets: [
            {
                label: 'IRP',
                data: COMPANY_DATA.irp,
                borderColor: CHART_COLORS.green.primary,
                backgroundColor: CHART_COLORS.green.light,
                borderWidth: 2,
                pointRadius: 4,
                pointBackgroundColor: CHART_COLORS.green.primary,
                fill: true
            }
        ]
    };
}

// Funzioni per la dashboard - riutilizzano le funzioni principali per evitare duplicazione
const getTrendRicaviEbitdaData_Dashboard = getTrendRicaviEbitdaData;
const getTrendPfnEbitdaData_Dashboard = getTrendPfnEbitdaData;
const getCicloCirData_Dashboard = getCicloCirData;
const getIRPData_Dashboard = getIRPData;

/**
 * Genera configurazione per il grafico Composizione Ricavi
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getComposizioneRicaviData() {
    return {
        labels: ['Materiali da costruzione', 'Altri prodotti'],
        datasets: [
            {
                data: [92, 8],
                backgroundColor: [
                    CHART_COLORS.blue.background,
                    CHART_COLORS.yellow.background
                ],
                borderColor: [
                    CHART_COLORS.blue.primary,
                    CHART_COLORS.yellow.primary
                ],
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Composizione Costi
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getComposizioneCostiData() {
    const labels = [
        'Acquisti e consumi', 
        'Costi variabili prod.', 
        'Costo del personale', 
        'Godimento beni terzi', 
        'Ammortamenti', 
        'Oneri finanziari'
    ];
    
    const data = [69.6, 10.3, 7.3, 4.7, 3.2, 1.3];
    
    const backgroundColors = [
        CHART_COLORS.blue.background,
        CHART_COLORS.red.background,
        CHART_COLORS.green.background,
        CHART_COLORS.yellow.background,
        CHART_COLORS.purple.background,
        CHART_COLORS.orange.background
    ];
    
    const borderColors = [
        CHART_COLORS.blue.primary,
        CHART_COLORS.red.primary,
        CHART_COLORS.green.primary,
        CHART_COLORS.yellow.primary,
        CHART_COLORS.purple.primary,
        CHART_COLORS.orange.primary
    ];
    
    return {
        labels,
        datasets: [
            {
                data,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Indici di Redditività
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getIndiciRedditData() {
    return {
        labels: ['ROI', 'ROE', 'ROS'],
        datasets: [
            {
                label: '2022',
                data: [COMPANY_DATA.roi[0], COMPANY_DATA.roe[0], COMPANY_DATA.ros[0]],
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: '2023',
                data: [COMPANY_DATA.roi[1], COMPANY_DATA.roe[1], COMPANY_DATA.ros[1]],
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            },
            {
                label: '2024',
                data: [COMPANY_DATA.roi[2], COMPANY_DATA.roe[2], COMPANY_DATA.ros[2]],
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Struttura Patrimoniale
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getStrutturaPatrimonialeData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 3),
        datasets: [
            {
                label: 'Immobilizzazioni',
                data: COMPANY_DATA.immobilizzazioni,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1,
                stack: 'Stack 0'
            },
            {
                label: 'Attivo Circolante',
                data: COMPANY_DATA.attivoCir,
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1,
                stack: 'Stack 0'
            },
            {
                label: 'Patrimonio Netto',
                data: COMPANY_DATA.patrimonioNetto,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1,
                stack: 'Stack 1'
            },
            {
                label: 'Passività',
                data: COMPANY_DATA.passivita,
                backgroundColor: CHART_COLORS.yellow.background,
                borderColor: CHART_COLORS.yellow.primary,
                borderWidth: 1,
                stack: 'Stack 1'
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Cash Flow
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getCashFlowData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 3),
        datasets: [
            {
                label: 'Cash Flow Operativo',
                data: COMPANY_DATA.cashFlowOp.slice(0, 3),
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: 'Cash Flow Investimenti',
                data: COMPANY_DATA.cashFlowInv,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            },
            {
                label: 'Variazione Netta di Cassa',
                data: COMPANY_DATA.varCassa,
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Componenti IRP
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getComponentiIRPData() {
    return {
        labels: ['Component Score', 'Leanus Score', 'Rating MCC', 'Z-Score Altman'],
        datasets: [
            {
                label: 'Punteggio',
                data: [67.00, 59.70, 83.90, 90.84],
                backgroundColor: [
                    CHART_COLORS.blue.background,
                    CHART_COLORS.red.background,
                    CHART_COLORS.green.background,
                    CHART_COLORS.yellow.background
                ],
                borderColor: [
                    CHART_COLORS.blue.primary,
                    CHART_COLORS.red.primary,
                    CHART_COLORS.green.primary,
                    CHART_COLORS.yellow.primary
                ],
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Indicatori Component Score
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getIndicatoriCSData() {
    const labels = ['PFN/EBITDA', 'EBIT/OF', 'Ciclo Circolante', 'EBITDA/Ricavi', 'Copertura AF', 'DSCR'];
    const punteggi = [80.00, 80.00, 40.00, 60.00, 100.00, 10.00];
    const pesi = [25, 20, 15, 15, 15, 10];
    
    return {
        labels,
        datasets: [
            {
                label: 'Punteggio',
                data: punteggi,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: 'Peso',
                data: pesi,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Benchmark Settoriale
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getBenchmarkSettorialeData() {
    const labels = ['EBITDA Margin', 'ROI', 'ROE', 'PFN/EBITDA', 'Giorni Clienti', 'Giorni Fornitori'];
    const aziendaData = [8.04, 9.66, 17.05, 2.79, 145, 136];
    const settoreData = [9.0, 7.76, 8.51, 0.10, 66, 93];
    
    return {
        labels,
        datasets: [
            {
                label: 'CIAPONI MARCO SRL',
                data: aziendaData,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: 'Media Settore',
                data: settoreData,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Proiezioni Finanziarie
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getProiezioniFinanziarieData() {
    return {
        labels: COMPANY_DATA.years.slice(0, 5),
        datasets: [
            {
                label: 'Ricavi',
                data: COMPANY_DATA.ricavi.slice(0, 5),
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1,
                yAxisID: 'y'
            },
            {
                label: 'EBITDA',
                data: COMPANY_DATA.ebitda.slice(0, 5),
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1,
                yAxisID: 'y'
            },
            {
                label: 'Cash Flow Operativo',
                data: COMPANY_DATA.cashFlowOp.slice(0, 5),
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1,
                yAxisID: 'y'
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Stress Test
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getStressTestData() {
    const labels = ['Variazione Ricavi', 'Variazione Costi Fissi', 'Variazione Crediti', 'Variazione Debiti'];
    const valoriCritici = [-22.96, 38.35, 20, -22];
    const valoriAttuali = [13.28, 0, 145, 136];
    
    return {
        labels,
        datasets: [
            {
                label: 'Valore Critico',
                data: valoriCritici,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            },
            {
                label: 'Valore Attuale',
                data: valoriAttuali,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Indicatori CCII
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getIndicatoriCCIIData() {
    const labels = ['OF/Ricavi', 'PN/Debiti', 'Attivo/Passivo Corrente', 'Cash Flow/Attivo', 'Debiti Prev./Attivo'];
    const valoriAttuali = [1.32, 33.66, 134.08, 7.50, 2.32];
    const soglieAllerta = [2.8, 6.5, 84.2, 1.9, 8.1];
    
    return {
        labels,
        datasets: [
            {
                label: 'Valore Attuale',
                data: valoriAttuali,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: 'Soglia di Allerta',
                data: soglieAllerta,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Capacità di Indebitamento
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getCapacitaIndebitamentoData() {
    const labels = ['Capacità Teorica (3.0x)', 'Capacità Teorica (2.5x)', 'Capacità Incrementale', 'Fido Consigliato'];
    const importi = [127668, -172663, 140000, 525];
    
    return {
        labels,
        datasets: [
            {
                label: 'Importo (€)',
                data: importi,
                backgroundColor: [
                    CHART_COLORS.blue.background,
                    CHART_COLORS.green.background,
                    CHART_COLORS.yellow.background,
                    CHART_COLORS.red.background
                ],
                borderColor: [
                    CHART_COLORS.blue.primary,
                    CHART_COLORS.green.primary,
                    CHART_COLORS.yellow.primary,
                    CHART_COLORS.red.primary
                ],
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Evoluzione Liquidità
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getEvoluzioneGiacenzaData() {
    return {
        labels: COMPANY_DATA.years,
        datasets: [
            {
                label: 'Liquidità',
                data: COMPANY_DATA.liquidita,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1,
                fill: true
            },
            {
                label: 'Liquidità/Ricavi',
                data: COMPANY_DATA.liquiditaRicavi,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1,
                yAxisID: 'y1'
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Ottimizzazioni Suggerite
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getOttimizzazioniSuggeriteData() {
    const labels = [
        'Gestione Crediti', 
        'Struttura Finanziaria', 
        'Marginalità', 
        'Capitale Circolante', 
        'Supply Chain', 
        'Controllo di Gestione', 
        'Strategia Commerciale'
    ];
    
    const impatti = [518850, 200000, 146000, 585234, 122000, 75000, 180000];
    
    const backgroundColors = [
        CHART_COLORS.blue.background,
        CHART_COLORS.red.background,
        CHART_COLORS.green.background,
        CHART_COLORS.yellow.background,
        CHART_COLORS.purple.background,
        CHART_COLORS.orange.background,
        CHART_COLORS.grey.background
    ];
    
    const borderColors = [
        CHART_COLORS.blue.primary,
        CHART_COLORS.red.primary,
        CHART_COLORS.green.primary,
        CHART_COLORS.yellow.primary,
        CHART_COLORS.purple.primary,
        CHART_COLORS.orange.primary,
        CHART_COLORS.grey.primary
    ];
    
    return {
        labels,
        datasets: [
            {
                label: 'Impatto Potenziale (€)',
                data: impatti,
                backgroundColor: backgroundColors,
                borderColor: borderColors,
                borderWidth: 1
            }
        ]
    };
}

/**
 * Genera configurazione per il grafico Scenario Post-Ottimizzazione
 * @returns {Object} Configurazione del dataset per Chart.js
 */
function getScenarioPostOttimizzazioneData() {
    const labels = ['EBITDA', 'EBIT', 'Utile Netto', 'Cash Flow Op.', 'ROE', 'Ciclo Circolante', 'DSCR'];
    
    const preOttimizzazione = [600662, 343719, 321084, 154093, 17.05, 111, 0.78];
    const postOttimizzazioneMin = [675000, 410000, 380000, 250000, 19.50, 90, 1.05];
    const postOttimizzazioneMax = [750000, 470000, 420000, 300000, 21.50, 80, 1.15];
    
    return {
        labels,
        datasets: [
            {
                label: 'Pre-Ottimizzazione',
                data: preOttimizzazione,
                backgroundColor: CHART_COLORS.blue.background,
                borderColor: CHART_COLORS.blue.primary,
                borderWidth: 1
            },
            {
                label: 'Post-Ottimizzazione (Min)',
                data: postOttimizzazioneMin,
                backgroundColor: CHART_COLORS.red.background,
                borderColor: CHART_COLORS.red.primary,
                borderWidth: 1
            },
            {
                label: 'Post-Ottimizzazione (Max)',
                data: postOttimizzazioneMax,
                backgroundColor: CHART_COLORS.green.background,
                borderColor: CHART_COLORS.green.primary,
                borderWidth: 1
            }
        ]
    };
}