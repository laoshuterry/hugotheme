(function () {
  var input = document.querySelector(".search-page input[name='q']");
  var meta = document.getElementById("search-meta");
  var results = document.getElementById("search-results");
  var empty = document.getElementById("search-empty");
  if (!input || !results) return;

  var params = new URLSearchParams(location.search);
  var initial = params.get("q") || "";
  input.value = initial;

  function card(item) {
    var img = item.cover
      ? '<a href="' + item.permalink + '"><img src="' + item.cover + '" alt=""></a>'
      : "";
    var badge = (item.categories && item.categories[0])
      ? '<span class="badge">' + item.categories[0] + "</span>"
      : "";
    return (
      '<article class="item">' +
        img +
        "<div>" +
          badge +
          "<h2><a href=\"" + item.permalink + "\">" + item.title + "</a></h2>" +
          "<p>" + (item.summary || "") + "</p>" +
          '<div class="meta"><span class="meta-item">' + (item.date || "") +
          "</span><span class=\"meta-item\">" + (item.reading || "") +
          " Min Reading</span></div>" +
        "</div>" +
      "</article>"
    );
  }

  function match(item, q) {
    var hay = [item.title, item.summary].concat(item.tags || [], item.categories || []).join(" ").toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function render(items, q) {
    results.innerHTML = "";
    if (!q) {
      if (meta) meta.textContent = "输入关键词开始搜索。";
      if (empty) empty.hidden = true;
      return;
    }
    if (meta) meta.textContent = "共 " + items.length + " 篇与 “" + q + "” 相关。";
    if (!items.length) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    results.innerHTML = items.map(card).join("");
  }

  fetch((document.documentElement.getAttribute("data-index") || "/index.json"))
    .then(function (res) { return res.json(); })
    .then(function (data) {
      window.__SEARCH_INDEX__ = data;
      function run(q) {
        q = (q || "").trim().toLowerCase();
        render(q ? data.filter(function (item) { return match(item, q); }) : [], (q || "").trim());
      }
      run(initial);
      input.addEventListener("input", function () { run(input.value); });
      input.form && input.form.addEventListener("submit", function (event) {
        event.preventDefault();
        var q = input.value.trim();
        var url = new URL(location.href);
        if (q) url.searchParams.set("q", q); else url.searchParams.delete("q");
        history.replaceState(null, "", url);
        run(q);
      });
    })
    .catch(function () {
      if (meta) meta.textContent = "搜索索引暂时不可用。";
    });
})();
