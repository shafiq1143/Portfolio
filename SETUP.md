# Quick Setup Guide

## Option 1: Install Node.js (Recommended)

1. **Download Node.js**: Visit https://nodejs.org and download the LTS version
2. **Install Node.js**: Run the installer and follow the setup wizard
3. **Verify Installation**: Open Command Prompt/PowerShell and run:
   ```bash
   node --version
   npm --version
   ```
4. **Install Dependencies**: In the portfolio folder, run:
   ```bash
   npm install
   ```
5. **Start the App**: Run:
   ```bash
   npm start
   ```

## Option 2: Use Online Editors

You can upload this project to:
- **CodeSandbox**: https://codesandbox.io
- **StackBlitz**: https://stackblitz.com
- **Replit**: https://replit.com

These platforms have Node.js pre-installed and will run the project automatically.

## Option 3: Docker (If you have Docker)

```bash
docker run -it --rm -v "$(pwd)":/app -w /app node:18-alpine sh
npm install
npm start
```

## Option 4: Static HTML Version (No Node.js Required)

I've created a standalone HTML version that works without any dependencies.

---

## Troubleshooting

### "npm not found" Error
This means Node.js isn't installed. Follow Option 1 above.

### Port Already in Use
If port 3000 is busy, the app will automatically try the next available port (3001, 3002, etc.)

### Permission Issues
On Windows, you may need to run Command Prompt as Administrator.

### Network Issues
If npm install fails, try:
```bash
npm install --registry https://registry.npmjs.org/
```

---

## Once Running

The app will open at:
- http://localhost:3000 (default)
- Or the next available port if 3000 is busy

You'll see:
- Modern, responsive portfolio design
- Dark/light mode toggle
- Smooth animations and transitions
- All sections: Hero, About, Skills, Projects, Experience, Contact
- Mobile-friendly interface

## Need Help?

If you encounter any issues:
1. Check that Node.js is properly installed
2. Ensure you're in the correct directory (portfolio folder)
3. Try deleting `node_modules` and running `npm install` again
4. Check the README.md file for detailed instructions
