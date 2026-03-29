# 🍐 Pear Media Lab - Gemini AI Prototype

A complete web application demonstrating Google Gemini 1.5 Flash API capabilities for text enhancement, image analysis, and creative content generation.

![React](https://img.shields.io/badge/React-18.2-61DAFB?logo=react) ![Gemini](https://img.shields.io/badge/Gemini-1.5%20Flash-4285F4?logo=google) ![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3.3-38B2AC?logo=tailwind-css)

## 🎯 Features

### 📝 Text Workflow
1. **User Input**: Enter a simple text prompt
2. **AI Enhancement**: Gemini AI transforms it into a detailed prompt
3. **Human Review**: Edit and approve the enhanced version
4. **Visualization**: Generate creative visual representation

### 🖼️ Image Workflow
1. **Image Upload**: Drag & drop or select an image (up to 5MB)
2. **AI Analysis**: Gemini Vision analyzes style, colors, mood, composition
3. **Variation Generation**: Create artistic variations based on analysis
4. **Comparison**: View original vs AI-generated variation side-by-side

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- Google Gemini API Key (Free from https://ai.google.dev/)

### Installation

```bash
# Clone or download the project
cd pear-media-gemini

# Install dependencies
npm install

# Create .env file and add your API key
echo "REACT_APP_GEMINI_KEY=your_api_key_here" > .env

# Start development server
npm start