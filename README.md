# LandLayer

## What is LandLayer?

LandLayer is a modern real estate investment platform that combines traditional property investing with cryptocurrency payments. Built with React and Tailwind CSS, it mirrors the functionality of Arrived.com while adding blockchain-based transaction capabilities.

<img src="./public/landlayer00.png" alt="LandLayer" style="width:100%; height:auto;" />

## Getting Started
- Prerequirements:<br/>
  `Node v22+`
- Installing Dependecies:<br/>
  ```bash
  npm install
  ```
- Running project:<br/>
  ```bash
  npm start
  ```

## Property Chat API

The Express server exposes `POST /chat`. It uses a lightweight, rule-based
parser and the sample listings in `server/data/properties.json`; no external
LLM or API key is required.

To run the chatbot together with its floating widget in the React app, use
`npm run dev:chat:app`. The API listens on port 4000 and Vite serves the app
on port 8000, proxying `/chat` requests to the API. To run only the API, use
`npm run dev:chat`.

```bash
curl -X POST http://localhost:4000/chat \
  -H "Content-Type: application/json" \
  -d "{\"message\":\"Show me apartments under $1200 in New York\"}"
```

The response contains a friendly reply and matching listings:

```json
{
  "reply": "Found 2 apartments under $1200 in New York.",
  "results": [
    { "id": 1, "city": "New York", "bedrooms": 2, "price": 1100 },
    { "id": 2, "city": "New York", "bedrooms": 1, "price": 1150 }
  ]
}
```

Queries can include a city, a maximum price (for example, "under $1200"), and
a bedroom count (for example, "2 bedrooms"). When no listing matches, the API
returns an empty `results` array and a friendly message. Run the API tests with
`npm test`.

## Deploying the frontend to GitHub Pages

The GitHub Actions workflow builds and publishes the frontend when changes are
pushed to `main`. In the repository, open **Settings → Pages** and set the
deployment source to **GitHub Actions**. The project is configured for the
`https://amrita40.github.io/real-estate-work/` project-site path.

GitHub Pages only hosts static frontend files; it does not run the Express
chat API. Deploy the chat API separately, then add a repository Actions
variable named `VITE_CHAT_API_URL` with its full public endpoint, including
`/chat` (for example, `https://your-api.example.com/chat`). The Pages workflow
uses this value when building the frontend. The chat endpoint allows
cross-origin requests because it only searches the public sample listings.

## Technical Overview

The platform is built using:

- React for component-based architecture
- Tailwind CSS for responsive styling
- React Router for client-side routing
- Three.js for 3D property visualizations
- Web3.js for blockchain interactions

## Learn More

- You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).
- To learn React, check out the [React documentation](https://reactjs.org/).

## Contributing

Contributions are welcome! Please:

1. Create a feature branch
2. Write comprehensive tests
3. Document new features
4. Ensure code style consistency
5. Submit pull requests with clear descriptions

## Acknowledgments

Special thanks to the LandLayer team for inspiration and the React/Tailwind CSS communities for their continued support and resources.

