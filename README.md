# Totalist v2

The second version of [List Total](https://github.com/aprilvanderslice/Totalist_v1). A shopping list app that totals all of the items on your list so you can estimate how much you'll spend on a shopping trip.

This version has a backend built with Express and a MySQL database which allows more functionality like user accounts (JSON Web Token is used for authentication), multiple lists, and editing lists and items.

## Built With
* React.js
* React Bootstrap
* JSON Web Token
* Express.js
* Sequelize
* MySQL

## How to Run on Your Machine

### Prerequisites
- Tested on Node 26. On Node 17 or newer, add `NODE_OPTIONS=--openssl-legacy-provider` to `.env`. The Node version will be decided in [#9](https://github.com/aprilage/Totalist_v2/issues/9).
- Git
- MySQL, installed and running. Full setup steps are coming in [#12](https://github.com/aprilage/Totalist_v2/issues/12).

### 1. Clone the repository
```bash
git clone https://github.com/aprilage/Totalist_v2.git
cd Totalist_v2
```

### 2. Install dependencies
```bash
npm install
npm install --prefix api
npm install --prefix reactjs
```

### 3. Configure environment variables
```bash
touch .env
```
Add these variables to `.env`, one per line, such as `SECRET=your-long-random-value`.
| Variable | Required? | Default | What it does |
|---|---|---|---|
| `SECRET` | Yes | none | Secret string used to sign and check login tokens. Use a long random value, and never commit it. |
| `NODE_ENV` | No | development | Which mode the API runs in, such as development or production. The API uses it to choose its settings and Sequelize uses it to pick which database configuration to use. |

Do not set `PORT` in `.env`. Both the API and the React dev server read it, so they would try to use the same port. The defaults work: React runs on 3000 and the API on 3001. See [#21](https://github.com/aprilage/Totalist_v2/issues/21).

### 4. Set up the database
First, set the MySQL `username`, `password` and `host` for your machine in the `development` section of `api/db/config.json`.

Then run these from the `api` folder:
```bash
cd api
npx sequelize-cli db:create
npx sequelize-cli db:migrate
```

Optional: seed the database with sample data
```bash
npx sequelize-cli db:seed:all
```

Go back to the project root before the next step:
```bash
cd ..
```

### 5. Start the app
From the project root:
```bash
npm run dev
```
Open `http://localhost:3000` (or the port printed in your terminal).


