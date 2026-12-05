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

## Property Chatbot

The floating widget runs entirely in the browser. It searches the sample
listings bundled from `server/data/properties.json` using a lightweight,
rule-based parser. It requires no API key or separately hosted backend, so it
works on static hosting such as GitHub Pages.

## Deploying the frontend to GitHub Pages

The GitHub Actions workflow builds and publishes the frontend when changes are
pushed to `main`. In the repository, open **Settings → Pages** and set the
deployment source to **GitHub Actions**. The project is configured for the
`https://amrita40.github.io/real-estate-work/` project-site path.

GitHub Pages hosts the frontend and the chatbot without a separate API
deployment. The chat widget searches the bundled sample listings locally.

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

