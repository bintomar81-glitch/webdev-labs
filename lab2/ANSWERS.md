
# Lab 2 — Git and GitHub
## Predictions and Answers

### Prediction 5a

After running `git init`, a hidden folder named `.git` appears. The `git status` command shows that I am on the main branch and that there are no commits yet.

### Prediction 5b

After running `git restore README.md`, the file returns to its last committed version. The uncommitted changes are removed. This shows that Git can restore a file from a saved commit.

### Question 5

**Why does Git have a staging area instead of committing every changed file automatically?**

The staging area allows me to choose which files I want to include in a commit. This helps me keep my commits organized without including unrelated changes.

### Prediction 8

The new commit made directly on GitHub does not appear in my local Git history immediately. I need to run `git pull` to download the changes from GitHub.

### Prediction 9

When I switch to the `main` branch before merging, the contact line is not in README.md. When I switch back to the `add-contact` branch, the contact line appears because it was added on that branch.

### Question 10

**How could two team members avoid most conflicts? Give two habits.**

1. Team members should run `git pull` regularly before starting their work to get the latest changes.
2. Team members should communicate and avoid editing the same lines of a file at the same time.

These habits help reduce merge conflicts.

## Part 10 — Git History

Output of `git log --oneline --graph` from the `git-practice` repository:

    *   486909a Merge title changes
    |\
    | * 80cde9e Update project title to include 'GitHub version'
    * | 29ae42e Rename title on laptop
    |/
    *   35b0981 Merge pull request #1 from bintomar81-glitch/add-contact
    |\
    | * 0aae7be Add contact line
    |/
    * 07ff958 AddUpdate README on GitHub note about direct GitHub edit
    * 691e93c Add a line about GitHub
    * 985b286 Ignore system files, dependencies, and temporary files
    * 38a03d4 Describe the purpose of the repository
    * 0fb69e3 ADD README
