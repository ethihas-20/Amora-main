# Whispered Duo

Whispered Duo is a web application designed to showcase a gallery of images and provide an admin portal for managing content. This project is built using React and TypeScript, ensuring a robust and type-safe development experience.

## Features

- **Gallery**: A visually appealing grid layout displaying images with details.
- **Admin Portal**: A secure area for administrators to manage images and user access.
  - **Dashboard**: Overview of key metrics and navigation options.
  - **Image Manager**: Upload, delete, and manage images in the gallery.
  - **Login**: Secure login functionality for admin users.

## Project Structure

```
whispered-duo
├── src
│   ├── components
│   │   ├── Admin
│   │   ├── Gallery
│   │   └── Layout
│   ├── pages
│   ├── services
│   ├── types
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── public
│   └── assets
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```
   cd whispered-duo
   ```
3. Install dependencies:
   ```
   npm install
   ```

## Usage

To start the development server, run:
```
npm run dev
```

Visit `http://localhost:3000` in your browser to view the application.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any enhancements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.