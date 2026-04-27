# 📖 Step-by-Step Installation Guide - Daily Sales Record

## Choose Your Operating System Below

---

## 🪟 WINDOWS 11 / WINDOWS 10

### STEP 1: Download Node.js
1. Go to https://nodejs.org
2. Click the **LTS** button (recommended version)
3. The download starts automatically
4. Find the file in your **Downloads** folder
5. **Double-click** the installer
6. Click **Next** → **Next** → **Next** → **Install**
7. Wait for it to finish
8. Click **Finish**

**Verify it worked:**
1. Press **Windows Key + R**
2. Type: `cmd`
3. Press **Enter**
4. In the black window, type: `node --version`
5. You should see a version number like `v18.x.x` or `v20.x.x`

---

### STEP 2: Extract the Zip File
1. Find **daily-sales-record.zip** (the file you downloaded)
2. **Right-click** on it
3. Select **"Extract All..."**
4. Choose a location (Desktop or Documents)
5. Click **Extract**
6. A new folder **daily-sales-record** will appear

---

### STEP 3: Open Terminal in the Project Folder
1. Open the **daily-sales-record** folder
2. Click on the **address bar** at the top (where it shows the path)
3. Type: `cmd`
4. Press **Enter**
5. A black terminal window opens in that folder

**Or alternative way:**
1. In Windows Explorer, go to your **daily-sales-record** folder
2. Press **Shift + Right-Click** (on empty space)
3. Select **"Open PowerShell window here"** or **"Open command window here"**

---

### STEP 4: Install Dependencies
In the terminal/command window, type:

```
npm install
```

Press **Enter** and wait. This takes 2-5 minutes. You'll see lots of text appearing.

**You'll know it's done when you see:**
```
added XXX packages
```

---

### STEP 5: Start the App
In the same terminal, type:

```
npm run dev
```

Press **Enter**. Wait a few seconds. You should see:

```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
➜  press h to show help
```

---

### STEP 6: Open in Browser
1. Open **Google Chrome**, **Edge**, or **Firefox**
2. In the address bar, type: `http://localhost:3000`
3. Press **Enter**

**Your app is now running! 🎉**

---

### STEP 7: Test the App
1. Click on **"Customers"** to test
2. Click **"+ Add Customer"**
3. Enter a name (e.g., "John")
4. Enter an email (e.g., "john@example.com")
5. You should see it appear below

**If you see your customer added → It's working! ✅**

---

### To Stop the App
In the terminal, press **Ctrl + C** (hold Ctrl and press C)

---

---

## 🍎 MAC

### STEP 1: Download Node.js
1. Go to https://nodejs.org
2. Click the **LTS** button
3. Download for **macOS**
4. The file downloads to **Downloads**
5. Find and **double-click** the installer
6. Follow the installation steps
7. Enter your password if asked

**Verify it worked:**
1. Open **Terminal** (search for "Terminal" in Spotlight)
2. Type: `node --version`
3. You should see a version number

---

### STEP 2: Extract the Zip File
1. Find **daily-sales-record.zip**
2. **Double-click** it
3. A new folder **daily-sales-record** appears automatically

---

### STEP 3: Open Terminal in Project Folder
1. Open **Terminal** (Cmd + Space, type "Terminal")
2. Type: `cd ` (with a space after it)
3. Drag the **daily-sales-record** folder into the terminal
4. Press **Enter**

**Or use this command:**
```
cd ~/Downloads/daily-sales-record
```

---

### STEP 4: Install Dependencies
Type:

```
npm install
```

Press **Enter** and wait 2-5 minutes.

When done, you'll see:
```
added XXX packages
```

---

### STEP 5: Start the App
Type:

```
npm run dev
```

Press **Enter**. You should see:

```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
```

---

### STEP 6: Open in Browser
1. Open **Safari**, **Chrome**, or **Firefox**
2. In the address bar: `http://localhost:3000`
3. Press **Enter**

**Your app is running! 🎉**

---

### STEP 7: Test the App
1. Click **"Customers"**
2. Click **"+ Add Customer"**
3. Add a name and email
4. See it appear below

---

### To Stop the App
Press **Ctrl + C** in the terminal

---

---

## 🐧 LINUX

### STEP 1: Install Node.js
Open **Terminal** and type:

**For Ubuntu/Debian:**
```
sudo apt update
sudo apt install nodejs npm
```

**For Fedora:**
```
sudo dnf install nodejs npm
```

**For Arch:**
```
sudo pacman -S nodejs npm
```

**Verify:**
```
node --version
```

---

### STEP 2: Extract the Zip File
```
unzip daily-sales-record.zip
cd daily-sales-record
```

---

### STEP 3: Install Dependencies
```
npm install
```

Wait 2-5 minutes for completion.

---

### STEP 4: Start the App
```
npm run dev
```

You should see:
```
VITE v5.x.x  ready in XXX ms

➜  Local:   http://localhost:3000/
```

---

### STEP 5: Open in Browser
1. Open **Firefox**, **Chrome**, or **Brave**
2. Go to: `http://localhost:3000`

**Your app is running! 🎉**

---

### To Stop the App
Press **Ctrl + C**

---

---

## ⚠️ TROUBLESHOOTING

### Problem: "npm: command not found"
**Solution:** Node.js didn't install. Go back and reinstall from nodejs.org

### Problem: "Port 3000 already in use"
**Solution:** Another app is using port 3000. 
- **Windows:** Open another terminal and run: `npm run dev` (it will use port 3001 instead)
- **Mac/Linux:** Type in terminal: `lsof -i :3000` to find what's using it

### Problem: "Cannot find module 'react'"
**Solution:** Run `npm install` again in the project folder

### Problem: Browser shows blank page
**Solution:** 
1. Press **F12** to open Developer Tools
2. Look for errors in red
3. Refresh the page (Ctrl+R or Cmd+R)

### Problem: Styles look weird
**Solution:** 
1. Clear browser cache (Ctrl+Shift+Delete)
2. Refresh page (Ctrl+R)
3. Hard refresh (Ctrl+F5)

### Problem: Can't find the terminal window
**Solution:**
- **Windows:** Press Windows Key, search for "cmd" or "PowerShell"
- **Mac:** Press Cmd+Space, type "Terminal"
- **Linux:** Press Ctrl+Alt+T

---

## ✅ SUCCESS CHECKLIST

- [ ] Node.js installed (can run `node --version`)
- [ ] Zip file extracted
- [ ] Terminal open in project folder
- [ ] `npm install` finished without errors
- [ ] `npm run dev` is running
- [ ] Browser shows the dashboard
- [ ] Can add customers/sales
- [ ] Charts display correctly

---

## 🎨 NEXT: Customization

Once the app is running, you can:

### Change the Color (Green → Blue)
1. Find file: **Dashboard.jsx**
2. Use Find & Replace (Ctrl+H)
3. Replace: `bg-green-500` with `bg-blue-500`
4. Replace: `bg-green-100` with `bg-blue-100`
5. Save and refresh browser

### Change the App Title
1. Open **index.html**
2. Find: `<title>Daily Sales Record</title>`
3. Change to: `<title>Your Company Name</title>`
4. Save and refresh

### Change the Header Text
1. Open **Dashboard.jsx**
2. Find: `Daily Sales Record`
3. Replace with your name
4. Save and refresh

---

## 🚀 DEPLOYMENT (After Testing)

### Build for Production
```
npm run build
```

This creates a **dist** folder with optimized files.

### Deploy to Vercel (Easiest)
1. Go to https://vercel.com/new
2. Connect your GitHub (or upload dist folder)
3. Click "Deploy"
4. Get a live URL

### Deploy to Firebase
```
npm install -g firebase-tools
firebase init hosting
firebase deploy
```

### Deploy to Netlify
1. Go to https://app.netlify.com
2. Drag & drop the **dist** folder
3. Get a live URL instantly

---

## 📞 IF YOU GET STUCK

1. **Check terminal for error messages** - They usually tell you what's wrong
2. **Google the error message** - Most errors have solutions online
3. **Try restarting** - Close terminal, open new one, try again
4. **Clear npm cache**: `npm cache clean --force`
5. **Reinstall**: `rm -rf node_modules && npm install`

---

## ✨ YOU'VE GOT THIS!

Just follow the steps for your operating system. It's designed to be simple and straightforward.

**Most common issue:** Forgetting to wait for `npm install` to finish. It's normal to see lots of text - just let it finish!

**Questions?** Everything is logged in the terminal window. Read the messages!

**Good luck! 🚀**
