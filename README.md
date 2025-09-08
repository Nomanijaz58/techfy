# Techfy Login & Signup Interface

A modern, responsive login and signup interface built with React, featuring a beautiful two-column design with social login options.

## Features

- **Modern Design**: Clean, professional interface with gradient backgrounds
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Social Login**: Facebook, Google, and LinkedIn login buttons
- **Form Validation**: Email and password input fields with focus states
- **Smooth Animations**: Hover effects and transitions for better UX
- **Accessibility**: Proper form labels and keyboard navigation

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the files
2. Navigate to the project directory
3. Install dependencies:

```bash
npm install
```

### Running the Application

Start the development server:

```bash
npm start
```

The application will open in your browser at `http://localhost:3000`.

### Building for Production

To create a production build:

```bash
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── LoginSignup.js      # Main component
│   └── LoginSignup.css     # Component styles
├── App.js                  # App component
├── App.css                 # App styles
├── index.js                # Entry point
└── index.css               # Global styles
```

## Technologies Used

- **React 18**: Modern React with hooks
- **CSS3**: Custom styling with flexbox and grid
- **Google Fonts**: Inter font family for typography
- **Responsive Design**: Mobile-first approach

## Customization

### Colors
The main colors can be customized in `LoginSignup.css`:
- Primary gradient: `#ff6b35` to `#f7931e`
- Social button colors: Facebook `#3b5998`, Google `#db4437`, LinkedIn `#0077b5`

### Typography
The font family is set to 'Inter' from Google Fonts. You can change this in `public/index.html`.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.
