/**
 * SCAN - Initializzazione Grafici Report Dettagliati (report/parteX_*.html)
 * 
 * Questo script gestisce l'inizializzazione di tutti i grafici presenti nei report dettagliati.
 * Utilizza Chart.js e si basa su configurazioni definite in charts_config.js.
 */

document.addEventListener('DOMContentLoaded', () => {
    console.log("Inizializzazione grafici report (se presenti)...");
    
    /**
     * Inizializza un grafico in modo sicuro, gestendo eventuali errori
     * @param {string} chartId - ID dell'elemento canvas
     * @param {string} chartType - Tipo di grafico (bar, line, pie, ecc.)
     * @param {Object} chartData - Dati da visualizzare
     * @param {Object} chartOptions - Opzioni di configurazione
     */
    const initChartSafely = (chartId, chartType, chartData, chartOptions) => {
        const chartElement = document.getElementById(chartId);
        if (!chartElement) return;
        
        try {
            initChart(chartId, chartType, chartData, chartOptions);
        } catch(e) {
            console.error(`Errore nell'inizializzazione del grafico ${chartId}:`, e);
        }
    };

    // Funzione helper per formattare valori monetari
    const formatCurrencyIfExists = (callback) => {
        return function(v) {
            return typeof callback === 'function' ? callback(v) : formatCurrency(v);
        };
    };

    // --- PARTE 1: Sintesi ---
    initChartSafely('mainMetricsChart', 'bar', getMainMetricsData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Valori in €000' }, 
                ticks: { callback: (v) => v.toLocaleString('it-IT') } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Evoluzione Ricavi, EBITDA e Patrimonio Netto' } 
        }
    });

    initChartSafely('currentAssetsLiabilitiesChart', 'bar', getCurrentAssetsLiabilitiesData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Valore (€)' }, 
                ticks: { callback: formatCurrencyIfExists() } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Andamento Attivo e Passivo Corrente' } 
        }
    });

    // --- PARTE 2: Economico ---
    initChartSafely('economicTrendChart', 'bar', getEconomicTrendData(), {
        ...commonChartOptions,
        scales: {
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Valori in €000' }, 
                ticks: { callback: (v) => v.toLocaleString('it-IT') } 
            },
            y1: { 
                position: 'right', 
                title: { display: true, text: 'EBITDA %' }, 
                grid: { drawOnChartArea: false }, 
                suggestedMin: 0, 
                suggestedMax: 15, 
                ticks: { callback: (v) => `${v}%` } 
            }
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Andamento Ricavi ed EBITDA 2022-2024' } 
        }
    });

    initChartSafely('marginalityChart', 'line', getMarginalityData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Percentuale sui Ricavi (%)' }, 
                suggestedMax: 25, 
                ticks: { callback: (v) => `${v}%` } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Evoluzione delle Marginalità' } 
        }
    });

    initChartSafely('profitabilityIndicesChart', 'line', getProfitabilityIndicesData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Percentuale (%)' }, 
                suggestedMin: 0, 
                suggestedMax: 40, 
                ticks: { callback: (v) => `${v}%` } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Andamento Indici di Redditività' } 
        }
    });

    initChartSafely('leverageChart', 'bar', getLeverageData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Percentuale (%)' }, 
                ticks: { callback: (v) => `${v}%` } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Confronto ROI vs ROE' } 
        }
    });

    // --- PARTE 3: Patrimoniale ---
    initChartSafely('assetsChart', 'pie', getAssetsData(), pieChartOptions);
    initChartSafely('liabilitiesChart', 'pie', getLiabilitiesData(), pieChartOptions);

    initChartSafely('investmentsStructureChart', 'bar', getInvestmentsStructureData(), {
        ...commonChartOptions,
        scales: { 
            x: { stacked: true }, 
            y: { 
                stacked: true, 
                title: { display: true, text: 'Valori in Euro' }, 
                ticks: { callback: formatCurrencyIfExists() } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Evoluzione Struttura Investimenti' } 
        }
    });

    initChartSafely('equityCompositionChart', 'doughnut', getEquityCompositionData(), doughnutChartOptions);
    initChartSafely('financialDebtChart', 'doughnut', getFinancialDebtData(), doughnutChartOptions);

    // Modifica tipo per PFN in linea, sovrapposto a barre stacked
    initChartSafely('pfnTrendChart', 'bar', (() => {
        const data = getPfnTrendData();
        if (data && data.datasets) {
            data.datasets = data.datasets.map(ds => ({
                ...ds,
                type: ds.label === 'PFN' ? 'line' : 'bar'
            }));
        }
        return data;
    })(), {
        ...commonChartOptions,
        scales: { 
            x: { stacked: true }, 
            y: { 
                stacked: true, 
                title: { display: true, text: 'Valori in Euro' }, 
                ticks: { callback: formatCurrencyIfExists() } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Andamento Posizione Finanziaria Netta (Stack: Debiti vs Liquidità)' } 
        }
    });

    // --- PARTE 4: Bancabilità ---
    initChartSafely('debtSustainabilityChart', 'radar', getDebtSustainabilityData(), radarChartOptions);

    initChartSafely('debtCostChart', 'bar', getDebtCostData(), {
        ...commonChartOptions,
        scales: {
            y: { 
                ...commonChartOptions.scales.y, 
                type: 'linear', 
                position: 'left', 
                title: { display: true, text: 'Valore (€000)' }, 
                ticks: { callback: (v) => v.toLocaleString('it-IT') } 
            },
            y1: { 
                type: 'linear', 
                position: 'right', 
                title: { display: true, text: 'Capacità Teorica Indebitamento (€000)' }, 
                grid: { drawOnChartArea: false }, 
                suggestedMin: 0, 
                ticks: { callback: (v) => v.toLocaleString('it-IT') } 
            }
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'EBITDA e Capacità di Indebitamento' } 
        }
    });

    // --- PARTE 5: Circolante e Flussi ---
    initChartSafely('workingCapitalCycleChart', 'bar', getWorkingCapitalCycleData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Giorni' } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Ciclo del Capitale Circolante vs Benchmark' } 
        }
    });

    initChartSafely('cashFlowWaterfallChart', 'bar', getCashFlowWaterfallData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Euro' }, 
                ticks: { callback: formatCurrencyIfExists() } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Composizione Flussi di Cassa 2024' }, 
            legend: { display: false } 
        }
    });

    initChartSafely('cashFlowTrendChart', 'line', getCashFlowTrendData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Euro' }, 
                ticks: { callback: formatCurrencyIfExists() } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Evoluzione Flussi di Cassa' } 
        }
    });

    initChartSafely('cashFlowProjectionChart', 'bar', getCashFlowProjectionData(), {
        ...commonChartOptions,
        scales: {
            y: { 
                ...commonChartOptions.scales.y, 
                type: 'linear', 
                position: 'left', 
                title: { display: true, text: 'Flussi (€)' }, 
                ticks: { callback: formatCurrencyIfExists() } 
            },
            y1: { 
                type: 'linear', 
                position: 'right', 
                title: { display: true, text: 'Liquidità Finale (€)' }, 
                grid: { drawOnChartArea: false }, 
                ticks: { callback: formatCurrencyIfExists() } 
            }
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Proiezioni Finanziarie 2024-2028' } 
        }
    });

    // --- PARTE 6: Rischi ---
    initChartSafely('zscoreChart', 'line', getZscoreData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Z-Score' }, 
                suggestedMin: 0, 
                suggestedMax: 4 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Evoluzione Z-Score e Soglie di Riferimento' } 
        }
    });

    initChartSafely('riskIndicatorsChart', 'radar', getRiskIndicatorsData(), radarChartOptions);

    initChartSafely('sensitivityChart', 'bar', getSensitivityData(), {
        ...commonChartOptions,
        scales: { 
            y: { 
                ...commonChartOptions.scales.y, 
                title: { display: true, text: 'Variazione percentuale critica (%)' }, 
                ticks: { callback: (v) => `${v}%` } 
            } 
        },
        plugins: { 
            ...commonChartOptions.plugins, 
            title: { display: true, text: 'Analisi di Sensitività - Variazioni Critiche' } 
        }
    });

    console.log("Inizializzazione grafici report completata (per elementi presenti).");
});