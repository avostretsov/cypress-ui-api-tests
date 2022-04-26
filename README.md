# cypress-ui-api-tests

## Prerequisites
Install Node

## Setup
Clone this repository, install dependencies:
```
git clone https://github.com/avostretsov/cypress-ui-api-tests.git
cd cypress-ui-api-tests
npm install
```

## Run Tests
To run API and frontend E2E tests:
```
npm test
```

To run API tests:
```
npm run nm:run
```

To run frontend E2E tests:
```
npm run cy:run
```

## Notes - API tests
Postman collection that is located in thw `postman` folder is a json file that contains all the API testing code which is a bit tricky to follow in the text editor.
For easier review it is recommended to open this collection from the Postman UI.
To do that follow the following steps:
1. Download postman: https://www.postman.com/downloads/
2. Create free user account > authenticate
3. From postman desctop app UI, click Import button > Upload P-Store.postman_collection.json
4. Optional: to run the automated test suite from Postman UI, create a new environment by clicking on the dropdown on the right upper hand side and set variable `host`
to `https://petstore.swagger.io/v2` value > Save > Select just created environment in the dropdown > Click on the P-Store collection on the left nav > Click Play button on the top right > Run P-Store

## Notes - Frontend E2E tests
Normally `cypress.env.json` would be a part of .gitignore and not commited as it contains sensetive info like user credentials.