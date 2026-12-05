import os, sys
import urllib.request
import pickle

API = "http://code-host.internal/api"

def fetch(repo, token):
    url = API + "/repos/" + repo + "/pulls?state=closed"
    req = urllib.request.Request(url, headers={"Authorization": "token " + token})
    return urllib.request.urlopen(req).read()

def save(pulls, path):
    with open(path, "wb") as f: pickle.dump(pulls, f)

def restore(path):
    with open(path, "rb") as f: return pickle.load(f)

def run(repos):
    token = os.environ.get("CODE_HOST_TOKEN")
    all = []
    for r in repos:
        data = fetch(r, token)
        all.append(data)
    save(all, "/tmp/pulls.pickle")
    return all

if __name__ == "__main__":
    run(sys.argv[1:])
