const catalogSearch = document.querySelector('#catalogSearch');
const searchTerm = document.querySelector('#searchTerm');
const catalogRows = document.querySelectorAll('#catalogBody tr');
const noResults = document.querySelector('#noResults');
const userSearch = document.querySelector('#userSearch');
const userName = document.querySelector('#userName');
const historyResult = document.querySelector('#historyResult');

catalogSearch.addEventListener('submit', (event) => {
    event.preventDefault();

    const term = searchTerm.value.trim().toLocaleLowerCase();
    let visibleRows = 0;

    catalogRows.forEach((row) => {
        const matches = row.dataset.search.includes(term);
        row.hidden = !matches;
        if (matches) visibleRows += 1;
    });

    noResults.hidden = visibleRows !== 0;
});

userSearch.addEventListener('submit', (event) => {
    event.preventDefault();

    const name = userName.value.trim();
    historyResult.textContent = name
        ? `No se encontraron registros recientes para "${name}".`
        : 'Ingrese un usuario para consultar su historial.';
});
