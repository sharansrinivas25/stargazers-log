const starredList = document.querySelector("#starred");

fetch("events.json")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`Could not load starred repositories (${response.status}).`);
    }
    return response.json();
  })
  .then((repositories) => {
    repositories.forEach(({ repo }) => {
      const item = document.createElement("li");
      const link = document.createElement("a");

      link.href = `https://github.com/${encodeURIComponent(repo).replace("%2F", "/")}`;
      link.textContent = repo;
      item.append(link);
      starredList.append(item);
    });
  })
  .catch((error) => {
    const item = document.createElement("li");
    item.className = "status";
    item.textContent = error.message;
    starredList.append(item);
  });
