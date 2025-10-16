/**
 * SCAN - Strategic Corporate Analysis Navigator
 * Configurazione Dati e Opzioni per Grafici Chart.js
 * Versione 1.3 - Dati Aggiornati per CIAPONI MARCO SRL
 */

// ======================================
// FUNZIONI DI UTILITÀ
// ======================================

/**
 * Formatta un valore come percentuale
 * @param {number} value - Valore da formattare
 * @returns {string} Valore formattato con 2 decimali e simbolo %
 */
function formatPercentage(value) {
    return value.toFixed(2) + '%';
}

/**
 * Formatta un valore come valuta
 * @param {number} value - Valore da formattare
 * @param {number} decimals - Numero di decimali (default: 0)
 * @returns {string} Valore formattato secondo locale italiano
 */
function formatCurrency(value, decimals = 0) {
    return value.toLocaleString('it-IT', {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals
    });
}

// ======================================
// FUNZIONI PER RECUPERARE I DATI SPECIFICI
// ======================================

// --- Dati per Dashboard Esecutiva (dashboard.html) ---

/**
 * Restituisce i dati per il grafico trend ricavi ed EBITDA
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getTrendRicaviEbitdaData_Dashboard() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            {
                label: "Ricavi (€)",
                data: [7184932, 6595770, 7471433], // Valori assoluti
                borderColor: 'rgb(25, 25, 112)',
                backgroundColor: 'rgba(25, 25, 112, 0.1)',
                type: 'line', 
                tension: 0.1, 
                yAxisID: 'y', 
                fill: true, 
                pointRadius: 3,
            },
            {
                label: "EBITDA (€)",
                data: [440895, 414025, 600662], // Valori assoluti
                borderColor: 'rgb(77, 140, 87)',
                backgroundColor: 'rgba(77, 140, 87, 0.7)',
                type: 'bar', 
                yAxisID: 'y', 
                barPercentage: 0.6, 
                categoryPercentage: 0.7
            },
            {
                label: "EBITDA Margin (%)",
                data: [6.1, 6.3, 8.04], // Percentuale
                borderColor: 'rgb(217, 140, 0)',
                backgroundColor: 'transparent',
                type: 'line', 
                tension: 0.1, 
                yAxisID: 'y1', 
                fill: false, 
                borderDash: [5, 5], 
                pointRadius: 3
            }
        ]
    };
}

/**
 * Restituisce i dati per il grafico trend PFN/EBITDA
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getTrendPfnEbitdaData_Dashboard() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            {
                label: "PFN/EBITDA",
                data: [3.51, 4.75, 2.79], // Valori del rapporto
                borderColor: 'rgb(77, 140, 87)',
                backgroundColor: 'rgba(77, 140, 87, 0.2)',
                tension: 0.1, 
                fill: true, 
                pointRadius: 5, 
                pointHoverRadius: 7,
                pointBackgroundColor: 'rgb(77, 140, 87)'
            },
            {
                label: 'Soglia Attenzione (<3x)',
                data: [3, 3, 3], // Linea target
                borderColor: 'rgb(255, 193, 7)',
                borderDash: [5, 5], 
                fill: false, 
                pointRadius: 0, 
                borderWidth: 2,
            }
        ]
    };
}

// --- Dati per Report Dettagliati (report/parteX_*.html) ---

/**
 * Restituisce i dati per il grafico delle metriche principali
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getMainMetricsData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "Ricavi (€000)", data: [7185, 6596, 7471], backgroundColor: "rgba(25, 25, 112, 0.7)" }, // Dati in migliaia
            { label: "EBITDA (€000)", data: [441, 414, 601], backgroundColor: "rgba(77, 140, 87, 0.7)" },
            { label: "Patrimonio Netto (€000)", data: [1143, 1561, 1883], backgroundColor: "rgba(217, 140, 0, 0.7)" }
        ]
    };
}

/**
 * Restituisce i dati per il grafico attivo/passivo corrente
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getCurrentAssetsLiabilitiesData() {
    return {
        labels: ["2023", "2024"],
        datasets: [
            { label: "Attivo Corrente", data: [5137291, 5611283], backgroundColor: "rgba(25, 25, 112, 0.7)" },
            { label: "Passivo Corrente", data: [3262813, 3374416], backgroundColor: "rgba(214, 34, 70, 0.7)" },
            { label: "Capitale Circolante Netto", data: [1874478, 2236867], backgroundColor: "rgba(77, 140, 87, 0.7)" }
        ]
    };
}

/**
 * Restituisce i dati per il grafico trend economico
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getEconomicTrendData() {
    const dataAbs = getTrendRicaviEbitdaData_Dashboard();
    // Converti i valori in migliaia
    dataAbs.datasets[0].data = dataAbs.datasets[0].data.map(v => v ? Math.round(v / 1000) : null); // Ricavi in K
    dataAbs.datasets[1].data = dataAbs.datasets[1].data.map(v => v ? Math.round(v / 1000) : null); // EBITDA in K
    dataAbs.datasets[0].label = "Ricavi (€000)";
    dataAbs.datasets[1].label = "EBITDA (€000)";
    return dataAbs;
}

/**
 * Restituisce i dati per il grafico della marginalità
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getMarginalityData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "Valore Aggiunto %", data: [25.7, 29.8, 30.4], borderColor: "rgba(25, 25, 112, 1)", fill: false },
            { label: "Margine di Contribuzione %", data: [18.8, 20.4, 20.0], borderColor: "rgba(42, 58, 128, 1)", fill: false },
            { label: "EBITDA %", data: [6.1, 6.3, 8.04], borderColor: "rgba(77, 140, 87, 1)", fill: false },
            { label: "EBIT %", data: [3.0, 3.8, 4.8], borderColor: "rgba(217, 140, 0, 1)", fill: false }
        ]
    };
}

/**
 * Restituisce i dati per il grafico degli indici di redditività
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getProfitabilityIndicesData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "ROE %", data: [34.22, 26.78, 17.05], borderColor: "rgba(25, 25, 112, 1)", backgroundColor: "rgba(25, 25, 112, 0.2)", fill: true},
            { label: "ROI %", data: [9.35, 5.24, 9.66], borderColor: "rgba(77, 140, 87, 1)", backgroundColor: "rgba(77, 140, 87, 0.2)", fill: true},
            { label: "ROS %", data: [3.0, 3.8, 4.8], borderColor: "rgba(217, 140, 0, 1)", backgroundColor: "rgba(217, 140, 0, 0.2)", fill: true}
        ]
    };
}

/**
 * Restituisce i dati per il grafico della leva finanziaria
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getLeverageData() {
    return {
        labels: ["2023", "2024"],
        datasets: [
            { label: "ROI (%)", data: [5.24, 9.66], backgroundColor: "rgba(25, 25, 112, 0.7)"},
            { label: "ROE (%)", data: [26.78, 17.05], backgroundColor: "rgba(77, 140, 87, 0.7)"}
        ]
    };
}

/**
 * Restituisce i dati per il grafico radar di benchmark
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getBenchmarkRadarData() {
    return {
        labels: ["Crescita Ricavi", "EBITDA Margin", "ROI", "Turnover", "Costo Personale", "PFN/EBITDA", "D/E"],
        datasets: [
            {
                label: "CIAPONI MARCO SRL", // Valori > 100 = Migliore della media
                data: [180, 100, 120, 105, 100, 70, 90], // DATI NORMALIZZATI basati sui report
                backgroundColor: "rgba(25, 25, 112, 0.3)", 
                borderColor: "rgba(25, 25, 112, 1)", 
                borderWidth: 2, 
                pointBackgroundColor: "rgba(25, 25, 112, 1)"
            },
            {
                label: "Media Settore", // Base 100
                data: [100, 100, 100, 100, 100, 100, 100],
                backgroundColor: "rgba(217, 140, 0, 0.3)", 
                borderColor: "rgba(217, 140, 0, 1)", 
                borderWidth: 2, 
                pointBackgroundColor: "rgba(217, 140, 0, 1)"
            }
        ]
    };
}

/**
 * Restituisce i dati per il grafico della composizione dell'attivo
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getAssetsData() {
    const originalData = [1805868, 16134, 52610, 1464160, 2996826, 407313]; // Immob. Mat, Fin, Immat, Magazzino, Crediti, Liquidità
    const total = originalData.reduce((a, b) => a + b, 0);
    return {
        labels: ["Immob. Materiali", "Immob. Finanziarie", "Immob. Immateriali", "Magazzino", "Crediti", "Liquidità"],
        _originalData: originalData, // Valori originali per tooltip
        datasets: [{
            data: originalData.map(v => total > 0 ? (v/total)*100 : 0), // Dati %
            backgroundColor: ["#191970", "#4a69bd", "#F44336", "#FFC107", "#4CAF50", "#6c757d"] // Palette definita
        }]
    };
}

/**
 * Restituisce i dati per il grafico della composizione del passivo
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getLiabilitiesData() {
    const originalData = [1883410, 1201936, 879695, 2427998, 146438]; // PN, Debt MLT, Debt BT, Debt Comm., Fondi
    const total = originalData.reduce((a, b) => a + b, 0);
    return {
        labels: ["Patrimonio Netto", "Debiti Fin. MLT", "Debiti Fin. BT", "Debiti Comm.", "Fondi"],
        _originalData: originalData,
        datasets: [{
            data: originalData.map(v => total > 0 ? (v/total)*100 : 0), // Dati %
            backgroundColor: ["#191970", "#4CAF50", "#FFC107", "#4a69bd", "#6c757d"] // Palette coerente
        }]
    };
}

/**
 * Restituisce i dati per il grafico della struttura degli investimenti
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getInvestmentsStructureData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "Immobilizzazioni", data: [1309225, 2244569, 1874612], backgroundColor: "rgba(25, 25, 112, 0.7)", stack: "Stack 0" },
            { label: "Crediti commerciali", data: [2780285, 2708512, 2996826], backgroundColor: "rgba(77, 140, 87, 0.7)", stack: "Stack 0" },
            { label: "Rimanenze", data: [1319064, 1350000, 1464160], backgroundColor: "rgba(217, 140, 0, 0.7)", stack: "Stack 0" },
            { label: "Liquidità", data: [317631, 462144, 407313], backgroundColor: "rgba(79, 109, 122, 0.7)", stack: "Stack 0" }
        ]
    };
}

/**
 * Restituisce i dati per il grafico della composizione del patrimonio netto
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getEquityCompositionData() {
    const originalData = [100000, 1462326, 321084, 0]; // Capitale Sociale, Riserve, Utile, Utili a nuovo
    const total = originalData.reduce((a, b) => a + b, 0);
    return {
        labels: ["Capitale Sociale", "Riserve", "Utile Esercizio", "Utili a Nuovo"],
        _originalData: originalData,
        datasets: [{
            data: originalData.map(v => total > 0 ? (v/total)*100 : 0), // Dati %
            backgroundColor: ["#191970", "#4CAF50", "#FFC107", "#4a69bd"]
        }]
    };
}

/**
 * Restituisce i dati per il grafico delle fonti di debito finanziario
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getFinancialDebtSourcesData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { 
                label: "Debiti Finanziari", 
                data: [1866483, 2427473, 2081631], 
                backgroundColor: "rgba(214, 34, 70, 0.7)",
                type: "bar",
                yAxisID: 'y'
            },
            { 
                label: "Patrimonio Netto", 
                data: [1142796, 1560872, 1883410], 
                backgroundColor: "rgba(25, 25, 112, 0.7)",
                type: "bar",
                yAxisID: 'y'
            },
            { 
                label: "Rapporto D/E", 
                data: [1.63, 1.56, 1.11], 
                type: "line",
                borderColor: "rgba(77, 140, 87, 1)",
                backgroundColor: "transparent",
                yAxisID: 'y1',
                borderWidth: 2,
                pointBackgroundColor: "rgba(77, 140, 87, 1)",
                fill: false
            }
        ]
    };
}

/**
 * Restituisce i dati per il grafico del trend della PFN
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getPfnTrendData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "Debiti Finanziari Tot.", data: [1866483, 2427473, 2081631], type: "bar", backgroundColor: "rgba(214, 34, 70, 0.7)", yAxisID: 'y' },
            { label: "Liquidità", data: [317631, 462144, 407313], type: "bar", backgroundColor: "rgba(77, 140, 87, 0.7)", yAxisID: 'y'},
            { label: "PFN", data: [1548852, 1965329, 1674318], type: "line", borderColor: "rgba(25, 25, 112, 1)", fill: false, yAxisID: 'y' }
        ]
    };
}

/**
 * Restituisce i dati per il grafico della sostenibilità del debito
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getDebtSustainabilityData() {
    // Valori normalizzati per il grafico radar
    return {
        labels: ["PFN/EBITDA", "D/E", "DSCR", "Oneri Fin./Ricavi", "Cash Flow Op./Ricavi", "Leanus Score"],
        datasets: [
            { label: "CIAPONI MARCO SRL", data: [70, 90, 78, 85, 40, 80], backgroundColor: "rgba(25, 25, 112, 0.2)", borderColor: "rgba(25, 25, 112, 1)" }, // Valori normalizzati basati sui dati reali
            { label: "Target/Benchmark", data: [100, 67, 100, 100, 100, 75], backgroundColor: "rgba(77, 140, 87, 0.2)", borderColor: "rgba(77, 140, 87, 1)" }
        ]
    };
}

/**
 * Restituisce i dati per il grafico del costo del debito
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getDebtCostData() { // Grafico Capacità Indebitamento
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "EBITDA (€000)", data: [441, 414, 601], type: "bar", yAxisID: "y", backgroundColor: "rgba(77, 140, 87, 0.7)" },
            { label: "Capacità Teorica Indeb. (3x EBITDA, €000)", data: [1323, 1242, 1803], type: "line", yAxisID: "y", borderColor: "rgba(25, 25, 112, 1)", fill: false }
        ]
    };
}

/**
 * Restituisce i dati per il grafico del ciclo del capitale circolante
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getWorkingCapitalCycleData() {
    return {
        labels: ["Crediti Clienti (DSO)", "Magazzino (DIO)", "Debiti Fornitori (DPO)", "Ciclo Circolante"],
        datasets: [
            { label: "CIAPONI MARCO SRL (Giorni)", data: [145, 102, 136, 111], backgroundColor: "rgba(25, 25, 112, 0.7)" },
            { label: "Benchmark Settore (Giorni)", data: [89, 150, 93, 74], backgroundColor: "rgba(77, 140, 87, 0.7)" }
        ]
    };
}

/**
 * Restituisce i dati per il grafico a cascata del cash flow
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getCashFlowWaterfallData() {
    // Implementazione con barre semplici per rappresentare la cascata
    return {
        labels: ["EBITDA", "Imposte", "+Δ Circ.", "=CF Op.", "-Invest.", "=FCF", "+Δ Debt", "-Divid.", "=Δ Cassa"],
        datasets: [{
            data: [600662, -125397, -321172, 154093, 135464, 289557, -344388, 0, -54831],
            backgroundColor: [ // Colori significativi
                '#4CAF50', // EBITDA (+)
                '#F44336', // Imposte (-)
                '#F44336', // Delta Circ. (-)
                '#4CAF50', // CF Op (+)
                '#4CAF50', // Investimenti (+) - disinvestimento netto
                '#4CAF50', // FCF (+)
                '#F44336', // Delta Debt (-) - riduzione indebitamento
                '#6c757d', // Dividendi (=) - nessun dividendo
                '#F44336'  // Delta Cassa (-)
            ]
        }]
    };
}

/**
 * Restituisce i dati per il grafico del trend del cash flow
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getCashFlowTrendData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "Cash Flow Operativo", data: [217199, 706683, 154093], borderColor: "rgba(77, 140, 87, 1)", fill: true, backgroundColor: "rgba(77, 140, 87, 0.1)"},
            { label: "Cash Flow Investimenti", data: [-247116, -1123161, 135464], borderColor: "rgba(214, 34, 70, 1)", fill: true, backgroundColor: "rgba(214, 34, 70, 0.1)" },
            { label: "Variazione Netta di Cassa", data: [-314129, 144513, -54831], borderColor: "rgba(25, 25, 112, 1)", fill: true, backgroundColor: "rgba(25, 25, 112, 0.1)" }
        ]
    };
}

/**
 * Restituisce i dati per il grafico delle proiezioni del cash flow
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getCashFlowProjectionData() {
    return {
        labels: ["2024", "2025E", "2026E", "2027E", "2028E"],
        datasets: [
            { label: "Cash Flow Operativo", data: [154093, 534410, 588551, 595942, 600869], type: 'bar', backgroundColor: "rgba(79, 109, 122, 0.7)", yAxisID: 'y' },
            { label: "Variazione Debiti Fin.", data: [-345842, -400645, -267097, -178065, -118710], type: 'bar', backgroundColor: "rgba(214, 34, 70, 0.7)", yAxisID: 'y' },
            { label: "Liquidità Finale", data: [407313, 541077, 862532, 1280409, 1762569], type: 'line', borderColor: "rgba(77, 140, 87, 1)", fill: false, yAxisID: 'y1' }
        ]
    };
}

/**
 * Restituisce i dati per il grafico dello Z-score
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getZscoreData() {
    return {
        labels: ["2022", "2023", "2024"],
        datasets: [
            { label: "Z-Score", data: [null, null, 3.42], borderColor: "rgba(25, 25, 112, 1)", fill: false },
            { label: "Soglia Sicurezza", data: [2.99, 2.99, 2.99], borderColor: "rgba(77, 140, 87, 1)", borderDash: [5, 5], fill: false, pointRadius: 0 },
            { label: "Soglia Rischio", data: [1.81, 1.81, 1.81], borderColor: "rgba(214, 34, 70, 1)", borderDash: [5, 5], fill: false, pointRadius: 0 }
        ]
    };
}

/**
 * Restituisce i dati per il grafico degli indicatori di rischio
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getRiskIndicatorsData() {
    // Dati normalizzati basati sui valori dell'azienda vs benchmark
    return {
        labels: ["ROI", "ROS", "D/E", "Cop. Immob.", "DSO", "DPO"], 
        datasets: [{
            label: "CIAPONI MARCO SRL",
            data: [120, 96, 90, 143, 61, 146], // Normalizzati dai dati dei report
            backgroundColor: "rgba(136, 141, 194, 0.5)", 
            borderColor: "rgba(97, 103, 173, 1)", 
            borderWidth: 2
        }, {
            label: "Target/Benchmark",
            data: [100, 100, 67, 100, 100, 100], // Benchmark normalizzato
            backgroundColor: "rgba(145, 190, 145, 0.4)", 
            borderColor: "rgba(103, 167, 103, 1)", 
            borderWidth: 2
        }]
    };
}

/**
 * Restituisce i dati per il grafico dell'analisi di sensitività
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getSensitivityData() {
    return {
        labels: ["Ricavi", "Costi Fissi", "Crediti Clienti (gg)", "Debiti Fornitori (gg)"],
        datasets: [{
            label: "Variazione Critica",
            data: [-22.96, 38.35, 20, -22], // Dati dai report - Basati sull'analisi di sensitività
            backgroundColor: ["#F44336", "#4CAF50", "#F44336", "#F44336"] // Colori per impatto
        }]
    };
}

/**
 * Restituisce i dati per il grafico della composizione del debito finanziario
 * @returns {Object} Configurazione dataset per Chart.js
 */
function getFinancialDebtData() {
    // Using data from getFinancialDebtSourcesData but formatted for doughnut chart
    const originalData = [879695, 1201936]; // Debiti BT, Debiti MLT (from existing data)
    const total = originalData.reduce((a, b) => a + b, 0);
    return {
        labels: ["Debiti Finanziari BT", "Debiti Finanziari MLT"],
        _originalData: originalData,
        datasets: [{
            data: originalData.map(v => total > 0 ? (v/total)*100 : 0),
            backgroundColor: ["#FFC107", "#4CAF50"]
        }]
    };
}

// ======================================
// OPZIONI COMUNI PER I GRAFICI
// ======================================

/**
 * Opzioni comuni per tutti i grafici
 */
const commonChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
        legend: {
            position: 'bottom',
            labels: { boxWidth: 12, padding: 15, font: { size: 11 } }
        },
        tooltip: {
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            titleFont: { weight: 'bold', size: 13 },
            bodyFont: { size: 12 },
            padding: 10,
            cornerRadius: 4,
            displayColors: true,
            boxPadding: 4,
            callbacks: {
                label: function(context) {
                    let label = context.dataset.label || context.label || '';
                    if (label) label += ': ';
                    
                    let value = context.parsed.y;
                    if (value === null || value === undefined) value = context.parsed.r; // Per radar

                    if (value !== null && value !== undefined) {
                        const axisID = context.dataset.yAxisID;
                        const labelText = context.label;
                        const datasetLabel = context.dataset.label || '';

                        if (datasetLabel.includes('%') || (axisID === 'y1' && context.chart.options.scales?.y1?.title?.text.includes('%'))) {
                            label += formatPercentage(value);
                        } else if (datasetLabel.includes('(gg)') || labelText?.includes('(gg)')) {
                            label += value.toFixed(0) + ' gg';
                        } else if (datasetLabel.includes('(x)') || labelText?.includes('(x)') || datasetLabel.includes('PFN/EBITDA') || datasetLabel.includes('D/E') || datasetLabel.includes('Z-Score')) {
                            label += value.toFixed(2) + (datasetLabel.includes('Z-Score') ? '' : 'x');
                        } else if (datasetLabel.includes('Score') && !datasetLabel.includes('Z-Score')) {
                            label += value.toFixed(2);
                        } else if (datasetLabel.includes('Variazione Critica')) { // Per grafico sensitività
                            label += value.toFixed(2) + (labelText.includes('(gg)') ? ' gg' : '%');
                        } else if (Math.abs(value) >= 1000000) {
                            label += formatCurrency(value / 1000000, 2) + ' M';
                        } else if (Math.abs(value) >= 1000) {
                            label += formatCurrency(value / 1000, 0) + ' K';
                        } else {
                            label += formatCurrency(value, (Math.abs(value) < 10 && value !== 0 ? 2 : 0));
                        }
                    } else {
                        label += 'N/D';
                    }
                    return label;
                }
            }
        }
    },
    scales: {
        x: {
            grid: { display: false },
            ticks: { font: { size: 11 } }
        },
        y: {
            grid: { color: '#e0e0e0', borderDash: [2, 3] },
            ticks: { font: { size: 11 } }
        }
    },
    animation: { duration: 400 }
};

/**
 * Opzioni specifiche per grafici a torta
 */
const pieChartOptions = {
    ...commonChartOptions,
    cutout: '0%',
    plugins: {
        ...commonChartOptions.plugins,
        tooltip: {
            ...commonChartOptions.plugins.tooltip,
            callbacks: {
                label: function(context) {
                    const label = context.label || '';
                    const value = context.raw || 0; // Usa valore raw (percentuale)
                    const originalValue = context.dataset._originalData ? context.dataset._originalData[context.dataIndex] : value;
                    const percentage = formatPercentage(value); // Formatta la percentuale
                    return `${label}: ${formatCurrency(originalValue)} (${percentage})`;
                }
            }
        }
    }
};

/**
 * Opzioni specifiche per grafici a ciambella
 */
const doughnutChartOptions = { 
    ...pieChartOptions, 
    cutout: '50%' 
};

/**
 * Opzioni specifiche per grafici radar
 */
const radarChartOptions = {
    ...commonChartOptions,
    scales: {
        r: {
            angleLines: { color: '#e0e0e0' },
            grid: { color: '#e0e0e0' },
            pointLabels: { font: { size: 10 } },
            ticks: {
                backdropColor: 'rgba(255, 255, 255, 0.75)',
                font: { size: 9 },
                maxTicksLimit: 5,
            },
            suggestedMin: 0,
        }
    },
    plugins: {
        ...commonChartOptions.plugins,
        tooltip: {
            ...commonChartOptions.plugins.tooltip,
            callbacks: {
                label: function(context) {
                    let label = context.dataset.label || '';
                    if (label) label += ': ';
                    if (context.parsed.r !== null) {
                        label += context.parsed.r.toFixed(1); // Valore asse radiale
                    }
                    return label;
                }
            }
        }
    }
};

console.log("charts_config.js caricato e pronto per CIAPONI MARCO SRL");