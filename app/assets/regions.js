(function () {
  var table = document.getElementById('province-table');
  if (!table) return;

  var tbody = table.tBodies[0];
  var rows = Array.prototype.slice.call(tbody.rows);
  var search = document.getElementById('province-search');
  var group = document.getElementById('group-filter');
  var count = document.getElementById('result-count');
  var footPop = document.getElementById('sum-pop');
  var footGrdp = document.getElementById('sum-grdp');
  var footNote = document.getElementById('sum-note');
  var download = document.getElementById('download-csv');
  var sortKey = null;
  var sortDir = 'desc';

  function visibleRows() {
    return rows.filter(function (row) {
      return !row.hidden;
    });
  }

  function format(n, digits) {
    return n.toLocaleString('en-US', {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits
    });
  }

  function update() {
    var query = search.value.trim().toLowerCase();
    var chosen = group.value;
    var shown = 0;
    var pop = 0;
    var grdp = 0;

    rows.forEach(function (row) {
      var name = row.getAttribute('data-name').toLowerCase();
      var island = row.getAttribute('data-group');
      var match = (query === '' || name.indexOf(query) !== -1) &&
        (chosen === '' || island === chosen);
      row.hidden = !match;
      if (match) {
        shown += 1;
        pop += Number(row.getAttribute('data-pop'));
        grdp += Number(row.getAttribute('data-grdp'));
      }
    });

    count.textContent = 'Showing ' + shown + ' of ' + rows.length + ' provinces';
    footPop.textContent = format(pop, 2) + 'm';
    footGrdp.textContent = format(grdp, 0);
    footNote.textContent = shown === 0
      ? 'No provinces match this filter.'
      : 'Selected provinces cover ' + format(pop / 283.5 * 100, 1) + '% of the national population and ' + format(grdp / 22139 * 100, 1) + '% of GDP.';
  }

  function sortBy(key, kind) {
    var dir = sortKey === key && sortDir === 'desc' ? 'asc' : 'desc';
    sortKey = key;
    sortDir = dir;

    rows.sort(function (a, b) {
      var av = a.getAttribute('data-' + key);
      var bv = b.getAttribute('data-' + key);
      var order;
      if (kind === 'number') {
        order = Number(av) - Number(bv);
      } else {
        order = av.localeCompare(bv);
      }
      return dir === 'asc' ? order : -order;
    });

    rows.forEach(function (row) {
      tbody.appendChild(row);
    });

    table.querySelectorAll('.sort-button').forEach(function (button) {
      var active = button.getAttribute('data-key') === key;
      button.removeAttribute('data-dir');
      if (active) button.setAttribute('data-dir', dir);
      var th = button.closest('th');
      if (th) th.setAttribute('aria-sort', active ? (dir === 'asc' ? 'ascending' : 'descending') : 'none');
    });
  }

  table.querySelectorAll('.sort-button').forEach(function (button) {
    button.addEventListener('click', function () {
      sortBy(button.getAttribute('data-key'), button.getAttribute('data-kind'));
    });
  });

  search.addEventListener('input', update);
  group.addEventListener('change', update);

  download.addEventListener('click', function () {
    var lines = [['Province', 'Island group', 'Population (millions)', 'GRDP (Rp trillion)', 'GRDP growth (%)', 'GRDP per capita (Rp million)'].join(',')];
    visibleRows().forEach(function (row) {
      var cells = Array.prototype.map.call(row.cells, function (cell) {
        var text = cell.textContent.trim().replace(/\s+/g, ' ');
        return /[",\n]/.test(text) ? '"' + text.replace(/"/g, '""') + '"' : text;
      });
      lines.push(cells.join(','));
    });
    var blob = new Blob([lines.join('\n') + '\n'], { type: 'text/csv;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = 'indonesia-provinces-2024.csv';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  });

  update();
})();
