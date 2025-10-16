// ======================================
// HELPER FUNCTIONS
// ======================================
/**
 * Formatta un valore numerico come valuta in formato italiano
 * @param {number} value - Valore da formattare
 * @param {number} decimals - Numero di decimali da visualizzare
 * @return {string} Valore formattato come valuta
 */
function formatCurrency(value, decimals = 0) {
    if (isNaN(value)) return value;
    return new Intl.NumberFormat('it-IT', { 
        style: 'currency', 
        currency: 'EUR', 
        minimumFractionDigits: decimals, 
        maximumFractionDigits: decimals 
    }).format(value);
}

/**
 * Formatta un valore numerico in formato italiano
 * @param {number} value - Valore da formattare
 * @param {number} decimals - Numero di decimali da visualizzare
 * @return {string} Valore formattato
 */
function formatNumber(value, decimals = 0) {
    if (isNaN(value)) return value;
    return new Intl.NumberFormat('it-IT', { 
        style: 'decimal', 
        minimumFractionDigits: decimals, 
        maximumFractionDigits: decimals 
    }).format(value);
}

/**
 * Formatta un valore numerico come percentuale in formato italiano
 * @param {number} value - Valore da formattare
 * @return {string} Valore formattato come percentuale
 */
function formatPercentage(value) {
    if (isNaN(value)) return value;
    return new Intl.NumberFormat('it-IT', { 
        style: 'decimal', 
        minimumFractionDigits: 1, 
        maximumFractionDigits: 1 
    }).format(value) + '%';
}

/**
 * Inizializza un grafico Chart.js
 * @param {string} canvasId - ID dell'elemento canvas
 * @param {string} type - Tipo di grafico
 * @param {Object} data - Dati del grafico
 * @param {Object} options - Opzioni di configurazione
 * @return {Chart|null} Istanza del grafico o null in caso di errore
 */
function initChart(canvasId, type, data, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) { 
        console.error(`Canvas element with ID '${canvasId}' not found.`); 
        return null; 
    }
    
    const ctx = canvas.getContext('2d');
    
    // Distruggi il grafico esistente se presente
    const existingChart = Chart.getChart(canvasId);
    if (existingChart) { 
        try { 
            existingChart.destroy(); 
        } catch(e) { 
            console.warn(`Could not destroy previous chart instance for ${canvasId}: ${e}`);
        } 
    }
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Verifica validità dei dati
    if (!data || !data.labels || !data.datasets) {
        ctx.fillStyle = '#dc3545';
        ctx.font = '14px "Titillium Web", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Errore: Dati non disponibili.', canvas.width / 2, canvas.height / 2);
        console.error(`Dati non validi forniti a initChart per ${canvasId}`);
        return null;
    }
    
    try {
        return new Chart(ctx, { type, data, options });
    } catch (error) {
        console.error(`Errore durante la creazione del grafico ${canvasId}:`, error);
        ctx.fillStyle = '#dc3545';
        ctx.font = '14px "Titillium Web", sans-serif';
        ctx.textAlign = 'center';
        const errorMessage = error.message && typeof error.message === 'string' 
            ? (error.message.length > 100 ? error.message.substring(0, 97) + '...' : error.message) 
            : 'Errore sconosciuto';
        ctx.fillText(`Errore grafico: ${errorMessage}`, canvas.width / 2, canvas.height / 2);
        return null;
    }
}

// ======================================
// CHART DATA (Bilancio Plus - CIAPONI MARCO SRL)
// ======================================
// Colori Consistenti
const COLORS = {
    attuale: {
        fill: 'rgba(74, 105, 189, 0.7)',
        border: 'rgba(74, 105, 189, 1)'
    },
    ottimizzato: {
        fill: 'rgba(76, 175, 80, 0.7)',
        border: 'rgba(76, 175, 80, 1)'
    }
};

// Dati per i grafici basati sulla relazione BilancioPlus
const ebitdaData = {
    labels: ['Attuale (2024)', 'Post Ottimizzazione'],
    datasets: [{
        label: 'EBITDA (€)', 
        data: [600662, 712500], // Valore medio dell'intervallo 675.000-750.000
        backgroundColor: [COLORS.attuale.fill, COLORS.ottimizzato.fill],
        borderColor: [COLORS.attuale.border, COLORS.ottimizzato.border], 
        borderWidth: 1
    }]
};

const ebitdaMarginData = {
    labels: ['Attuale (2024)', 'Post Ottimizzazione'],
    datasets: [{
        label: 'EBITDA Margin (%)', 
        data: [8.04, 9.5], // Valore medio dell'intervallo 9.00-10.00
        backgroundColor: [COLORS.attuale.fill, COLORS.ottimizzato.fill],
        borderColor: [COLORS.attuale.border, COLORS.ottimizzato.border], 
        borderWidth: 1
    }]
};

const pfnEbitdaData = {
    labels: ['Attuale (2024)', 'Post Ottimizzazione'],
    datasets: [{
        label: 'PFN/EBITDA', 
        data: [2.79, 2.15], // Valore medio dell'intervallo 2.00-2.30
        backgroundColor: [COLORS.attuale.fill, COLORS.ottimizzato.fill],
        borderColor: [COLORS.attuale.border, COLORS.ottimizzato.border], 
        borderWidth: 1
    }]
};

const leanusScoreData = {
    labels: ['Attuale (2024)', 'Post Ottimizzazione'],
    datasets: [{
        label: 'Leanus Score', 
        data: [3.97, 4.75], // Valore medio dell'intervallo 4.50-5.00
        backgroundColor: [COLORS.attuale.fill, COLORS.ottimizzato.fill],
        borderColor: [COLORS.attuale.border, COLORS.ottimizzato.border], 
        borderWidth: 1
    }]
};

// ======================================
// CHART OPTIONS
// ======================================
// Opzioni di base per i grafici a barre
const barChartOptions = {
    responsive: true, 
    maintainAspectRatio: false, 
    indexAxis: 'x',
    scales: { 
        y: { 
            beginAtZero: true, 
            ticks: {} 
        }, 
        x: { 
            grid: { display: false }
        } 
    },
    plugins: { 
        legend: { display: false }, 
        title: { display: false },
        tooltip: {
            callbacks: {
                label: function(context) {
                    let label = context.dataset.label || '';
                    if (label) label += ': ';
                    
                    const value = context.parsed.y;
                    if (context.dataset.label.includes('(gg)')) {
                        label += formatNumber(value, 0) + ' gg';
                    } else if (context.dataset.label.includes('(%)')) {
                        label += formatPercentage(value);
                    } else if (context.dataset.label.includes('Score')) {
                        label += formatNumber(value, 2);
                    } else if (context.dataset.label.includes('PFN/EBITDA')) {
                        label += formatNumber(value, 2);
                    } else {
                        label += formatCurrency(value, 0);
                    }
                    return label;
                }
            }
        }
    },
    animation: { duration: 400 }
};

// Opzioni specifiche per ogni tipo di grafico
const ebitdaOptions = { 
    ...barChartOptions, 
    scales: { 
        ...barChartOptions.scales, 
        y: { 
            ...barChartOptions.scales.y, 
            ticks: { 
                callback: function(v) { return formatCurrency(v, 0); } 
            } 
        } 
    } 
};

const ebitdaMarginOptions = { 
    ...barChartOptions, 
    scales: { 
        ...barChartOptions.scales, 
        y: { 
            ...barChartOptions.scales.y, 
            suggestedMin: 7, 
            suggestedMax: 11, 
            ticks: { 
                callback: function(v) { return formatPercentage(v); } 
            } 
        } 
    } 
};

const pfnEbitdaOptions = { 
    ...barChartOptions, 
    scales: { 
        ...barChartOptions.scales, 
        y: { 
            ...barChartOptions.scales.y, 
            suggestedMin: 0, 
            suggestedMax: 3, 
            ticks: { 
                callback: function(v) { return formatNumber(v, 2); } 
            } 
        } 
    } 
};

const leanusScoreOptions = { 
    ...barChartOptions, 
    scales: { 
        ...barChartOptions.scales, 
        y: { 
            ...barChartOptions.scales.y, 
            suggestedMin: 0, 
            suggestedMax: 6, 
            ticks: { 
                callback: function(v) { return formatNumber(v, 1); } 
            } 
        } 
    } 
};

// ======================================
// CHART INITIALIZATION & OTHER SCRIPTS
// ======================================
document.addEventListener('DOMContentLoaded', function() {
    console.log("Initializing scripts for Bilancio Plus CIAPONI MARCO SRL (Embedded)...");
    
    // Inizializzazione grafici con gestione errori
    const charts = [
        { id: 'ebitdaChart', type: 'bar', data: ebitdaData, options: ebitdaOptions },
        { id: 'ebitdaMarginChart', type: 'bar', data: ebitdaMarginData, options: ebitdaMarginOptions },
        { id: 'pfnEbitdaChart', type: 'bar', data: pfnEbitdaData, options: pfnEbitdaOptions },
        { id: 'leanusScoreChart', type: 'bar', data: leanusScoreData, options: leanusScoreOptions }
    ];
    
    charts.forEach(chart => {
        try { 
            initChart(chart.id, chart.type, chart.data, chart.options); 
        } catch(e) { 
            console.error(`Errore init ${chart.id}:`, e); 
        }
    });

    // Aggiornamento anno corrente
    const yearElements = [
        document.getElementById('currentYearSidebar'),
        document.getElementById('currentYearFooter')
    ];
    
    const currentYear = new Date().getFullYear();
    yearElements.forEach(element => {
        if (element) element.textContent = currentYear;
    });

    // Gestione badge IRP
    const irpScoreValue = 72.61; // CIAPONI MARCO SRL IRP dalla relazione
    const irpHeaderBadge = document.getElementById('irp-header-badge');
    
    if(irpHeaderBadge) {
        let badgeClass = 'bg-danger';
        
        if (irpScoreValue >= 60) {
            badgeClass = 'bg-success';
        } else if (irpScoreValue >= 40) {
            badgeClass = 'bg-warning text-dark';
        }
        
        irpHeaderBadge.className = `badge ${badgeClass} me-3`;
        irpHeaderBadge.textContent = `IRP: ${irpScoreValue.toFixed(1)}`;
    }

    // Definizione funzioni globali se non esistenti
    if (typeof window.logout !== 'function') { 
        window.logout = function() { 
            console.log("Logout placeholder"); 
        }; 
    }
    
    if (typeof window.printDocument !== 'function') { 
        window.printDocument = function() { 
            window.print(); 
        }; 
    }
    
    console.log("All scripts initialization complete (Embedded).");
});