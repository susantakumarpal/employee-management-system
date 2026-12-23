# PeopleDesk — Employee Management System
A responsive HTML, CSS and JavaScript CRUD demonstration using fictional employee data and browser LocalStorage.

## Run locally
From the project directory run `python -m http.server 8000` and open http://localhost:8000. No npm installation required.

## Features
Register, list, search, filter, edit and delete employees. Duplicate emails are rejected. Records persist in the same browser and origin. No server, authentication or shared database is provided.

## Verification
Run `node --check js/app.js`. Manually register a fictional employee, reject a duplicate email, search/filter, edit, refresh to verify persistence, cancel deletion, then confirm deletion. Repeat on a narrow viewport. Record actual outcomes and screenshots before submission.

## GitHub submission
The archive includes a local Git repository and four merged feature branches. Local merges are not GitHub pull requests. Create an empty public GitHub repository, then run:

```sh
git remote add origin https://github.com/YOUR_USERNAME/employee-management-system.git
git push -u origin main
git push origin feature/registration feature/employee-list feature/update-employee feature/delete-employee feature/documentation
```
Open a GitHub pull request from `feature/documentation` into `main`, review and merge it. Then run `git pull origin main`. Capture screenshots of the app, Git history, branches, repository and merged PR. Add screenshots and commit/push them. Use only fictional data. Keep the submitted version unchanged during review.

AI assistance was used to generate the implementation and local history; review the code and perform the manual checks yourself before submission.
