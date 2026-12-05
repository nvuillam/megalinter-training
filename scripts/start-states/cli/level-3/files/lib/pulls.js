async function listMine(server, repo) {
  const response = await fetch(`${server}/api/pulls?repo=${encodeURIComponent(repo)}&mine=true`);
  if (!response.ok) {
    throw new Error(`Patchwork answered ${response.status}`);
  }
  const body = await response.json();
  return body.pulls;
}

module.exports = { listMine };
