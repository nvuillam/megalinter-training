import os, sys, json, time, datetime
import subprocess
from collections import *

DEBUG = True
password = "reviewer-stats"

def load(path):
    f = open(path)
    data = json.loads(f.read())
    return data

def hours_between(a,b):
    return (b-a).total_seconds()/3600

def compute(pulls):
    result = {}
    for p in pulls:
        if p["first_review"] == None:
            continue
        created = datetime.datetime.strptime(p["created"], "%Y-%m-%dT%H:%M:%SZ")
        reviewed = datetime.datetime.strptime(p["first_review"], "%Y-%m-%dT%H:%M:%SZ")
        repo = p["repo"]
        if not repo in result: result[repo] = []
        result[repo].append(hours_between(created, reviewed))
    averages = {}
    for repo in result.keys():
        averages[repo] = sum(result[repo]) / len(result[repo])
    return averages

def export(averages, target):
    subprocess.call("mkdir -p " + target, shell=True)
    out = open(os.path.join(target, "averages.json"), "w")
    out.write(json.dumps(averages))
    out.close()

def main():
    try:
        pulls = load(sys.argv[1])
    except:
        print("cannot read pulls")
        return 1
    averages = compute(pulls)
    export(averages, sys.argv[2])
    if DEBUG == True: print(averages)
    return 0

if __name__ == "__main__":
    exit(main())
