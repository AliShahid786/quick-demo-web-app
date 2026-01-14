# Full-Stack Product Management Web Application

A simple CRUD application built with React, Spring Boot, and DB2.

## Technologies Used

### Backend
- **Spring Boot 3.2.0** - Java framework
- **DB2** - Database
- **Spring Data JPA** - ORM
- **Maven** - Build tool

### Frontend
- **React 18** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling

## Features

- ✅ Create new products
- ✅ View all products
- ✅ Update existing products
- ✅ Delete products

## Prerequisites

Before running this application, make sure you have:

1. **Java 17** or higher installed
2. **Node.js 16** or higher and npm installed
3. **DB2 Database** installed and running
4. **Maven** installed (or use Maven wrapper included)

## Database Setup

1. Create a DB2 database named `productdb`:
   ```sql
   CREATE DATABASE productdb
   ```

2. Update the database configuration in `backend/src/main/resources/application.properties`:
   ```properties
   spring.datasource.url=jdbc:db2://localhost:50000/productdb
   spring.datasource.username=YOUR_USERNAME
   spring.datasource.password=YOUR_PASSWORD
   ```

## Running the Application

### Backend (Spring Boot)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Build the project:
   ```bash
   mvn clean install
   ```

3. Run the application:
   ```bash
   mvn spring-boot:run
   ```

The backend will start on `http://localhost:8080`

### Frontend (React)

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

The frontend will open automatically at `http://localhost:3000`

## API Endpoints

- `GET /api/products` - Get all products
- `GET /api/products/{id}` - Get product by ID
- `POST /api/products` - Create a new product
- `PUT /api/products/{id}` - Update a product
- `DELETE /api/products/{id}` - Delete a product

## Project Structure

```
quick demo web app/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/example/productapp/
│   │   │   │   ├── ProductAppApplication.java
│   │   │   │   ├── controller/
│   │   │   │   │   └── ProductController.java
│   │   │   │   ├── model/
│   │   │   │   │   └── Product.java
│   │   │   │   ├── repository/
│   │   │   │   │   └── ProductRepository.java
│   │   │   │   └── service/
│   │   │   │       └── ProductService.java
│   │   │   └── resources/
│   │   │       └── application.properties
│   └── pom.xml
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── ProductList.js
    │   │   └── ProductForm.js
    │   ├── App.js
    │   ├── App.css
    │   └── index.js
    └── package.json
```

## Troubleshooting

### DB2 Connection Issues
- Ensure DB2 is running and accessible
- Verify connection details in `application.properties`
- Check firewall settings for port 50000

### Port Already in Use
- Backend: Change port in `application.properties` with `server.port=8081`
- Frontend: Set PORT environment variable: `set PORT=3001` (Windows) or `PORT=3001 npm start` (Mac/Linux)

## License

MIT
