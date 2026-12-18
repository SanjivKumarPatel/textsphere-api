
# TextSphere API

TextSphere API is an AI-powered REST API that classifies input text into one of four categories: Complaint, Query, Feedback, or Other. It uses Groq AI to analyze text and returns the predicted category along with a confidence score.

Built using Node.js, Express 5, and the official Groq SDK, the project uses ES modules.

## Features

- AI-powered text classification using Groq.
- Supports four categories: Complaint, Query, Feedback, and Other.
- Returns a confidence score with the classification result.
- Validates input data and maximum text length.
- Handles AI provider errors and invalid responses.
- Provides a health-check endpoint.
- Configurable environment variables.
- CORS support for frontend integration.
- Centralized error handling.
- Asynchronous error handling middleware.

## Tech Stack

- Node.js
- Express 5
- Groq SDK
- JavaScript (ES Modules)
- dotenv
- cors
- Thunder Client

## Project Structure

```text
textsphere-api/
├── config/
│   └── ai.js
├── controllers/
│   └── classifyController.js
├── middleware/
│   └── asyncHandler.js
├── routes/
│   └── classifyRoutes.js
├── app.js
├── server.js
├── .env
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/textsphere-api.git
cd textsphere-api
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root directory.

```env
PORT=3000
GROQ_API_KEY=your_groq_api_key
GROQ_MODEL=openai/gpt-oss-20b
AI_TIMEOUT_MS=15000
MAX_INPUT_LENGTH=2000
CORS_ORIGIN=*
```

Replace `your_groq_api_key` with your actual Groq API key.

Never commit your `.env` file to GitHub.

### 4. Start the server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

When the server starts successfully, you should see:

```text
TextSphere API running on http://localhost:3000
```

## Environment Variables

| Variable | Required | Default | Description |
|---|---|---|---|
| PORT | No | 3000 | Server port |
| GROQ_API_KEY | Yes | None | Groq API authentication key |
| GROQ_MODEL | No | openai/gpt-oss-20b | AI model used for classification |
| AI_TIMEOUT_MS | No | 15000 | AI request timeout in milliseconds |
| MAX_INPUT_LENGTH | No | 2000 | Maximum allowed text length |
| CORS_ORIGIN | No | * | Allowed frontend origin |

## API Documentation

### 1. Welcome Route

**Endpoint:** `GET /`

Returns a welcome message.

Example response:

```json
{
  "success": true,
  "message": "Welcome to TextSphere API"
}
```

### 2. Health Check

**Endpoint:** `GET /health`

Checks whether the API server is running.

Example response:

```json
{
  "success": true,
  "message": "TextSphere API is running",
  "status": "ok"
}
```

### 3. Classify Text

**Endpoint:** `POST /api/classify`

Classifies the submitted text using Groq AI.

**Request Headers:**

```text
Content-Type: application/json
```

**Request Body:**

```json
{
  "text": "My order arrived broken and I want a refund."
}
```

**Success Response (200 OK):**

```json
{
  "success": true,
  "data": {
    "category": "Complaint",
    "confidence": 0.98,
    "model": "openai/gpt-oss-20b"
  }
}
```

The confidence value is an approximate estimate returned by the AI model. Actual values may vary.

## Classification Categories

| Category | Description |
|---|---|
| Complaint | Dissatisfaction, problems, or requests for fixes or compensation |
| Query | Questions or requests for information or assistance |
| Feedback | Opinions, suggestions, appreciation, or praise |
| Other | Text that does not clearly fit the other categories |

## Example Test Cases

| Input | Expected Category |
|---|---|
| How do I reset my password? | Query |
| My application keeps crashing. | Complaint |
| I love the new application design. | Feedback |
| The weather is beautiful today. | Other |

## Error Handling

The API returns errors in the following format:

```json
{
  "success": false,
  "error": "Error message"
}
```

| Status Code | Description |
|---|---|
| 400 | Missing, empty, invalid, or excessively long text |
| 404 | Requested route not found |
| 413 | Request body exceeds the configured 10 KB limit |
| 500 | Unexpected internal server error or missing API key |
| 502 | AI provider connection, request, or response error |
| 504 | AI provider request timeout |

## Testing with Thunder Client

The API can be tested using Thunder Client in Visual Studio Code.

1. Open Thunder Client.
2. Create a new request.
3. Select the POST method.
4. Enter the endpoint:

```text
http://localhost:3000/api/classify
```

5. Select Body → JSON.
6. Enter a test request:

```json
{
  "text": "How can I change my account password?"
}
```

7. Click Send.
8. Verify the returned category and confidence score.

The API also supports testing the welcome route and health-check endpoint using GET requests.

## Security and Configuration

- Store API keys in environment variables.
- Never upload `.env` to GitHub.
- Configure a specific `CORS_ORIGIN` when connecting a production frontend.
- Validate incoming request data.
- Avoid exposing internal error details to API clients.

## Future Improvements

- Add API authentication and authorization.
- Implement rate limiting.
- Add automated unit and integration tests.
- Add request logging.
- Support additional classification categories.
- Integrate a frontend application.

## License

This project is licensed under the MIT License.
