// ======================================
// HELPER FUNCTIONS
// ======================================

/**
 * Formats a number as currency with the specified number of decimal places
 * @param {number} value - The value to format
 * @param {number} decimals - Number of decimal places to show
 * @returns {string} Formatted currency string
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
 * Formats a number as percentage with one decimal place
 * @param {number} value - The value to format
 * @returns {string} Formatted percentage string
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
 * Initializes or updates a chart on the specified canvas
 * @param {string} canvasId - The ID of the canvas element
 * @param {string} type - The chart type
 * @param {Object} data - The chart data
 * @param {Object} options - The chart options
 * @returns {Object|null} The chart instance or null if initialization failed
 */
function initChart(canvasId, type, data, options) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
        console.error(`Canvas element with ID '${canvasId}' not found.`);
        return null;
    }
    const ctx = canvas.getContext('2d');

    // Clear previous chart instance if exists
    if (canvas.chartInstance) {
        try {
            canvas.chartInstance.destroy();
        } catch(e) { 
            console.warn(`Could not destroy previous chart instance for ${canvasId}: ${e}`); 
        }
    }

    // Validate data
    if (!data || !data.labels || !data.datasets) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'red';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Errore: Dati non disponibili o malformati.', canvas.width / 2, canvas.height / 2);
        console.error(`Dati non validi forniti a initChart per ${canvasId}`);
        return null;
    }

    try {
        canvas.chartInstance = new Chart(ctx, {
            type,
            data,
            options
        });
        return canvas.chartInstance;
    } catch (error) {
        console.error(`Errore durante la creazione del grafico ${canvasId}:`, error);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'red';
        ctx.font = '14px Arial';
        ctx.textAlign = 'center';
        const errorMessage = error.message.length > 100 ? error.message.substring(0, 97) + '...' : error.message;
        ctx.fillText(`Errore grafico: ${errorMessage}`, canvas.width / 2, canvas.height / 2);
        return null;
    }
}

/**
 * Determines the appropriate format for a value based on its context
 * @param {Object} context - The chart tooltip context
 * @returns {string} Formatted value string
 */
function formatTooltipValue(context) {
    let label = context.dataset.label || context.label || '';
    if (label) label += ': ';
    
    let value = context.parsed.y;
    if (value === null || value === undefined) value = context.parsed.r;
    
    if (value === null || value === undefined) return label + 'N/D';
    
    const axisID = context.dataset.yAxisID;
    const labelText = context.label;
    const datasetLabel = context.dataset.label || '';
    
    // Format based on data type
    if (datasetLabel.includes('%') || (axisID === 'y1' && context.chart.options.scales?.y1?.title?.text.includes('%'))) {
        return label + formatPercentage(value);
    } 
    
    if (datasetLabel.includes('(gg)') || labelText?.includes('(gg)') || 
        datasetLabel.includes('DSO') || datasetLabel.includes('DIO') || 
        datasetLabel.includes('DPO') || datasetLabel.includes('Ciclo Circolante')) {
        return label + value.toFixed(0) + ' gg';
    } 
    
    if (datasetLabel.includes('(x)') || labelText?.includes('(x)') || 
        datasetLabel.includes('PFN/EBITDA') || datasetLabel.includes('D/E') || 
        datasetLabel.includes('Z-Score')) {
        return label + value.toFixed(2) + (datasetLabel.includes('Z-Score') ? '' : 'x');
    } 
    
    if (datasetLabel.includes('Score') && !datasetLabel.includes('Z-Score')) {
        return label + value.toFixed(2);
    } 
    
    if (datasetLabel.includes('Variazione Critica')) {
        return label + value.toFixed(2) + (labelText.includes('(gg)') ? ' gg' : '%');
    } 
    
    if (Math.abs(value) >= 1000000) {
        return label + formatCurrency(value / 1000000, 1) + ' M';
    } 
    
    if (Math.abs(value) >= 1000) {
        return label + formatCurrency(value / 1000, 0) + ' K';
    } 
    
    return label + formatCurrency(value, (Math.abs(value) < 10 && value !== 0 ? 2 : 0));
}

// ======================================
// CHART DATA (CIAPONI MARCO S.R.L.)
// ======================================
const chartData = {
    trendRicaviEbitda: {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: "Ricavi (€)",
                data: [7184932, 6595770, 7471433],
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
                data: [440895, 414025, 600662],
                borderColor: 'rgb(77, 140, 87)',
                backgroundColor: 'rgba(77, 140, 87, 0.7)',
                type: 'bar', 
                yAxisID: 'y', 
                barPercentage: 0.6, 
                categoryPercentage: 0.7
            },
            {
                label: "EBITDA Margin (%)",
                data: [6.1, 6.3, 8.04],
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
    },
    trendPfnEbitda: {
        labels: ['2022', '2023', '2024'],
        datasets: [
            {
                label: "ROE (%)",
                data: [34.22, 26.78, 17.05],
                borderColor: 'rgb(77, 140, 87)',
                backgroundColor: 'rgba(77, 140, 87, 0.2)',
                tension: 0.1, 
                fill: true, 
                pointRadius: 5, 
                pointHoverRadius: 7,
                pointBackgroundColor: 'rgb(77, 140, 87)'
            },
            {
                label: "ROI (%)",
                data: [9.35, 5.24, 9.66],
                borderColor: 'rgb(217, 140, 0)',
                backgroundColor: 'rgba(217, 140, 0, 0.2)',
                tension: 0.1, 
                fill: true, 
                pointRadius: 5, 
                pointHoverRadius: 7,
                pointBackgroundColor: 'rgb(217, 140, 0)'
            },
            {
                label: 'D/E (x)',
                data: [1.63, 1.56, 1.11],
                borderColor: 'rgb(74, 105, 189)',
                backgroundColor: 'rgba(74, 105, 189, 0.2)',
                tension: 0.1, 
                fill: true, 
                pointRadius: 5, 
                pointHoverRadius: 7,
                pointBackgroundColor: 'rgb(74, 105, 189)'
            }
        ]
    },
    trendWorkingCapital: {
        labels: ['2022', '2023', '2024'],
        datasets: [
            { 
                label: 'DSO', 
                data: [140, 148, 145], 
                borderColor: '#4CAF50', 
                backgroundColor: 'rgba(76, 175, 80, 0.2)', 
                fill: false, 
                tension: 0.1 
            },
            { 
                label: 'DIO', 
                data: [67, 74, 71], 
                borderColor: '#FFC107', 
                backgroundColor: 'rgba(255, 193, 7, 0.2)', 
                fill: false, 
                tension: 0.1 
            },
            { 
                label: 'DPO', 
                data: [127, 142, 136], 
                borderColor: '#4a69bd', 
                backgroundColor: 'rgba(74, 105, 189, 0.2)', 
                fill: false, 
                tension: 0.1 
            },
            { 
                label: 'Ciclo Circolante', 
                data: [80, 80, 111], 
                borderColor: '#F44336', 
                backgroundColor: 'rgba(244, 67, 54, 0.2)', 
                fill: true, 
                tension: 0.1, 
                borderWidth: 2 
            }
        ]
    },
    trendCashFlowOp: {
        labels: ['2022', '2023', '2024'],
        datasets: [{
            label: 'Cash Flow Operativo / Ricavi (%)',
            data: [3.0, 10.7, 2.06],
            borderColor: 'rgb(77, 140, 87)',
            backgroundColor: 'rgba(77, 140, 87, 0.2)',
            fill: true,
            tension: 0.1
        }]
    }
};

// ======================================
// CHART OPTIONS
// ======================================

/**
 * Common chart options used as base for all charts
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
                label: formatTooltipValue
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
 * Format Y-axis ticks for currency values
 * @param {number} value - The value to format
 * @returns {string} Formatted value
 */
function formatCurrencyTicks(value) {
    if (Math.abs(value) >= 1000000) return (value / 1000000).toFixed(1) + ' M';
    if (Math.abs(value) >= 1000) return (value / 1000).toFixed(0) + ' K';
    return value;
}

/**
 * Format Y-axis ticks for percentage values
 * @param {number} value - The value to format
 * @returns {string} Formatted percentage
 */
function formatPercentageTicks(value) {
    return value.toFixed(1) + '%';
}

// Specific options for Revenue/EBITDA chart
const trendRicEbitdaOptionsCda = {
    ...commonChartOptions,
    scales: {
        y: {
            beginAtZero: true,
            title: { display: true, text: 'Valore (€)' },
            position: 'left',
            ticks: {
                callback: formatCurrencyTicks
            }
        },
        y1: {
            beginAtZero: false,
            title: { display: true, text: 'EBITDA Margin (%)' },
            position: 'right',
            grid: { drawOnChartArea: false },
            suggestedMin: 0,
            suggestedMax: 15,
            ticks: {
                callback: formatPercentageTicks
            }
        },
        x: {
            grid: { display: false },
            ticks: { font: { size: 11 } }
        }
    },
    plugins: {
        ...commonChartOptions.plugins,
        title: { display: false }
    }
};

// Specific options for PFN/EBITDA chart
const trendPfnEbitdaOptionsCda = {
    ...commonChartOptions,
    scales: {
        y: {
            beginAtZero: false,
            suggestedMin: 0,
            suggestedMax: 35,
            title: { display: true, text: 'Valore (%)' },
            ticks: {
                callback: formatPercentageTicks
            }
        },
        x: { grid: { display: false } }
    },
    plugins: {
        ...commonChartOptions.plugins,
        title: { display: false }
    }
};

// Specific options for Working Capital chart
const trendWorkingCapitalOptionsCda = {
    ...commonChartOptions,
    scales: {
        y: {
            beginAtZero: false,
            suggestedMin: 0,
            suggestedMax: 150,
            title: { display: true, text: 'Giorni' },
            ticks: {
                callback: value => `${value}`
            }
        },
        x: { grid: { display: false } }
    },
    plugins: {
        ...commonChartOptions.plugins,
        title: { display: false }
    }
};

// Specific options for Cash Flow Operations chart
const trendCashFlowOpOptionsCda = {
    ...commonChartOptions,
    scales: {
        y: {
            beginAtZero: false,
            title: { display: true, text: 'Cash Flow Operativo / Ricavi (%)' },
            ticks: {
                callback: formatPercentageTicks
            },
            suggestedMin: 0,
            suggestedMax: 12
        },
        x: { grid: { display: false } }
    },
    plugins: {
        ...commonChartOptions.plugins,
        title: { display: false }
    }
};

// ======================================
// CHART INITIALIZATION LOGIC
// ======================================

/**
 * Updates the IRP display elements based on the score value
 * @param {number} irpScoreValue - The IRP score value
 */
function updateIrpDisplay(irpScoreValue) {
    const irpHeaderBadge = document.getElementById('irp-header-badge');
    const scoreCircle = document.querySelector('.irp-score-circle');
    const categoryTextElement = document.querySelector('.irp-category-text');
    const categoryBadge = categoryTextElement ? categoryTextElement.querySelector('.status-badge') : null;

    // Default values
    let badgeHeaderClass = 'bg-success';
    let circleClass = 'risk-low';
    let categoryText = 'Basso';
    let categoryTextColor = 'text-success';
    let badgeClass = 'bg-success';
    let categoryBadgeText = 'B+';
    let categoryBadgeTextColor = '';

    // Determine display properties based on score
    if (irpScoreValue >= 80 && irpScoreValue < 90) {
        // Default values are already set
    } else if (irpScoreValue >= 70 && irpScoreValue < 80) {
        categoryText = 'Moderato'; 
        categoryBadgeText = 'B';
    } else if (irpScoreValue >= 60 && irpScoreValue < 70) {
        badgeHeaderClass = 'bg-warning'; 
        circleClass = 'risk-medium';
        categoryText = 'Moderato-Alto'; 
        categoryTextColor = 'text-warning'; 
        badgeClass = 'bg-warning'; 
        categoryBadgeText = 'C';
    } else if (irpScoreValue < 60) {
        badgeHeaderClass = 'bg-danger'; 
        circleClass = 'risk-high';
        categoryText = 'Elevato'; 
        categoryTextColor = 'text-danger'; 
        badgeClass = 'bg-danger'; 
        categoryBadgeText = 'D';
    }

    // Update header badge
    if (irpHeaderBadge) {
        irpHeaderBadge.className = `badge ${badgeHeaderClass} me-3`;
        irpHeaderBadge.textContent = `IRP: ${irpScoreValue.toFixed(1)}`;
    }

    // Update score circle
    if (scoreCircle) {
        scoreCircle.classList.remove('risk-low', 'risk-medium', 'risk-high');
        scoreCircle.classList.add(circleClass);
    }

    // Update category text and badge
    if (categoryTextElement && categoryBadge) {
        categoryTextElement.classList.remove('text-success', 'text-warning', 'text-danger');
        categoryTextElement.textContent = '';
        categoryTextElement.appendChild(document.createTextNode(`Rischio ${categoryText} `));
        categoryTextElement.classList.add(categoryTextColor);
        
        categoryBadge.className = `status-badge ${badgeClass}`;
        categoryBadge.textContent = categoryBadgeText;
        
        if (categoryBadgeTextColor) {
            categoryBadge.classList.add(categoryBadgeTextColor);
        } else {
            categoryBadge.classList.remove('text-dark');
        }
        
        categoryTextElement.appendChild(categoryBadge);
    }
}

/**
 * Initialize all charts and page elements
 */
function initializePage() {
    console.log("Initializing CDA charts for CIAPONI MARCO S.R.L.");

    // Initialize all charts
    const charts = [
        { id: 'trendRicaviEbitdaChart', type: 'bar', data: chartData.trendRicaviEbitda, options: trendRicEbitdaOptionsCda },
        { id: 'trendPfnEbitdaChart', type: 'line', data: chartData.trendPfnEbitda, options: trendPfnEbitdaOptionsCda },
        { id: 'trendWorkingCapitalChart', type: 'line', data: chartData.trendWorkingCapital, options: trendWorkingCapitalOptionsCda },
        { id: 'trendCashFlowOpChart', type: 'line', data: chartData.trendCashFlowOp, options: trendCashFlowOpOptionsCda }
    ];
    
    charts.forEach(chart => {
        initChart(chart.id, chart.type, chart.data, chart.options);
    });

    // Update year in sidebar and footer
    const currentYear = new Date().getFullYear();
    const yearElements = [
        document.getElementById('currentYearSidebar'),
        document.getElementById('currentYearFooterReport')
    ];
    
    yearElements.forEach(element => {
        if (element) element.textContent = currentYear;
    });

    // Set up IRP score display
    const irpScoreValue = 72.61;
    updateIrpDisplay(irpScoreValue);
    
    console.log("CDA charts initialization complete.");
}

// ======================================
// EVENT LISTENERS AND GLOBAL FUNCTIONS
// ======================================
document.addEventListener('DOMContentLoaded', initializePage);

// Define global functions if not already defined
window.logout = window.logout || function() {
    console.log("Logout action triggered (placeholder)");
};

window.printDocument = window.printDocument || function() {
    window.print();
};