const startDate = new Date('2024-11-01')
const endDate = new Date('2026-08-31')
const diffDate = new Date(endDate - startDate)
const years = diffDate.getUTCFullYear() - 1970
const months = diffDate.getUTCMonth()
document.getElementById('continuous-period').textContent = `${years} an${years === 1 ? '' : 's'} ${months} mois`
