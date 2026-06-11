# FUTURE_FS_02
Mini CRM

# Mini CRM Dashboard

A simple full stack Mini CRM application used to manage and track leads. It allows users to add, update, and delete client information while visualizing progress through a dashboard.

## Features

* Add new leads with name and email
* Update lead status and notes
* Delete leads
* View total, new, contacted, and converted leads
* Dashboard with chart visualization
* Dark and light mode support
* Data stored using SQLite database

## Tech Stack

Frontend

* HTML
* CSS
* JavaScript
* Chart.js

Backend

* Node.js
* Express.js

Database

* SQLite

## Project Structure

mini-crm/

server/
server.js
db.js

client/
index.html
style.css
script.js

package.json
README.md

## Installation and Setup

1. Clone the project
   git clone https://github.com/AfrinShehnas/FUTURE_FS_02

2. Navigate to project folder
   cd mini-crm

3. Install dependencies
   npm install

4. Start the server
   node server/server.js

5. Open the frontend
   Open client/index.html in your browser

## API Endpoints

GET /leads
Fetch all leads

POST /leads
Create a new lead

PUT /leads/:id
Update a lead

DELETE /leads/:id
Delete a lead

## Author

Afrin Shehnas
