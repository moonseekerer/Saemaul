import { build } from 'esbuild';
import fs from 'fs-extra';
import path from 'path';
import { execSync } from 'child_process';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const publicDir = path.join(rootDir, 'public');

async function runBuild() {
  console.log('🚀 Starting custom high-performance build script...');

  // 1. Clean dist directory
  await fs.emptyDir(distDir);
  console.log('✔ Cleaned dist directory');

  // 2. Run esbuild
  console.log('📦 Bundling React application with esbuild...');
  await build({
    entryPoints: [path.join(rootDir, 'src', 'main.jsx')],
    bundle: true,
    minify: true,
    sourcemap: false,
    format: 'esm',
    outdir: path.join(distDir, 'assets'),
    entryNames: 'index',
    jsx: 'automatic',
    loader: {
      '.jsx': 'jsx',
      '.js': 'jsx',
      '.png': 'file',
      '.svg': 'file',
      '.jpg': 'file',
      '.jpeg': 'file'
    },
    define: {
      'process.env.NODE_ENV': '"production"',
      'import.meta.env': JSON.stringify({
        BASE_URL: '/',
        MODE: 'production',
        DEV: false,
        PROD: true,
        VITE_FIREBASE_API_KEY: 'AIzaSyCkyhnqk4VTX20xEHvmzFe5r9sNYgUXYbk',
        VITE_FIREBASE_AUTH_DOMAIN: 'saemaul-sdgs.firebaseapp.com',
        VITE_FIREBASE_PROJECT_ID: 'saemaul-sdgs',
        VITE_FIREBASE_STORAGE_BUCKET: 'saemaul-sdgs.firebasestorage.app',
        VITE_FIREBASE_MESSAGING_SENDER_ID: '550605640090',
        VITE_FIREBASE_APP_ID: '1:550605640090:web:4e30a84be713ec065c6a23',
        VITE_FIREBASE_MEASUREMENT_ID: 'G-Y500T29XVM',
        VITE_GROQ_API_KEY_1: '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',
        VITE_GROQ_API_KEY_2: '',
        VITE_GROQ_API_KEY_3: '',
        VITE_ADMIN_EMAILS: '',
        VITE_TEAM_MEMBER_1_STUDENT_ID: '',
        VITE_TEAM_MEMBER_1_TEL: '',
        VITE_TEAM_MEMBER_1_EMAIL: '',
        VITE_TEAM_MEMBER_2_STUDENT_ID: '',
        VITE_TEAM_MEMBER_2_TEL: '',
        VITE_TEAM_MEMBER_2_EMAIL: '',
        VITE_TEAM_MEMBER_3_STUDENT_ID: '',
        VITE_TEAM_MEMBER_3_TEL: '',
        VITE_TEAM_MEMBER_3_EMAIL: ''
      }),
      'import.meta.env.BASE_URL': '"/"',
      'import.meta.env.MODE': '"production"',
      'import.meta.env.DEV': 'false',
      'import.meta.env.PROD': 'true',
      'import.meta.env.VITE_FIREBASE_API_KEY': '"AIzaSyCkyhnqk4VTX20xEHvmzFe5r9sNYgUXYbk"',
      'import.meta.env.VITE_FIREBASE_AUTH_DOMAIN': '"saemaul-sdgs.firebaseapp.com"',
      'import.meta.env.VITE_FIREBASE_PROJECT_ID': '"saemaul-sdgs"',
      'import.meta.env.VITE_FIREBASE_STORAGE_BUCKET': '"saemaul-sdgs.firebasestorage.app"',
      'import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID': '"550605640090"',
      'import.meta.env.VITE_FIREBASE_APP_ID': '"1:550605640090:web:4e30a84be713ec065c6a23"',
      'import.meta.env.VITE_FIREBASE_MEASUREMENT_ID': '"G-Y500T29XVM"',
      'import.meta.env.VITE_GROQ_API_KEY_1': '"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"',
      'import.meta.env.VITE_GROQ_API_KEY_2': '""',
      'import.meta.env.VITE_GROQ_API_KEY_3': '""',
      'import.meta.env.VITE_ADMIN_EMAILS': '""',
      'import.meta.env.VITE_TEAM_MEMBER_1_STUDENT_ID': '""',
      'import.meta.env.VITE_TEAM_MEMBER_1_TEL': '""',
      'import.meta.env.VITE_TEAM_MEMBER_1_EMAIL': '""',
      'import.meta.env.VITE_TEAM_MEMBER_2_STUDENT_ID': '""',
      'import.meta.env.VITE_TEAM_MEMBER_2_TEL': '""',
      'import.meta.env.VITE_TEAM_MEMBER_2_EMAIL': '""',
      'import.meta.env.VITE_TEAM_MEMBER_3_STUDENT_ID': '""',
      'import.meta.env.VITE_TEAM_MEMBER_3_TEL': '""',
      'import.meta.env.VITE_TEAM_MEMBER_3_EMAIL': '""'
    }
  });
  console.log('✔ JS & CSS bundled successfully!');

  // 2.5 Compile Tailwind CSS and merge with bundled component CSS
  console.log('🎨 Compiling Tailwind CSS...');
  execSync('npx tailwindcss -i src/index.css -o dist/assets/tailwind.css --minify', { stdio: 'inherit' });
  
  // Merge esbuild component CSS (Chatbot.css, Feedback.css, etc.) and Tailwind CSS
  const bundledCssPath = path.join(distDir, 'assets', 'index.css');
  const tailwindCssPath = path.join(distDir, 'assets', 'tailwind.css');
  let finalCss = '';
  if (await fs.pathExists(tailwindCssPath)) {
    finalCss += await fs.readFile(tailwindCssPath, 'utf-8') + '\n';
    await fs.remove(tailwindCssPath);
  }
  if (await fs.pathExists(bundledCssPath)) {
    finalCss += await fs.readFile(bundledCssPath, 'utf-8');
  }
  await fs.writeFile(bundledCssPath, finalCss, 'utf-8');
  console.log('✔ Tailwind CSS & Component CSS merged successfully!');

  // 3. Copy index.html and update script & css tags
  const indexHtmlPath = path.join(rootDir, 'index.html');
  let indexHtmlContent = await fs.readFile(indexHtmlPath, 'utf-8');

  // Replace src/main.jsx with assets/index.js
  indexHtmlContent = indexHtmlContent.replace('/src/main.jsx', '/assets/index.js');
  indexHtmlContent = indexHtmlContent.replace('src/main.jsx', '/assets/index.js');

  // Insert CSS link before </head>
  if (!indexHtmlContent.includes('assets/index.css')) {
    indexHtmlContent = indexHtmlContent.replace('</head>', '  <link rel="stylesheet" href="/assets/index.css">\n</head>');
  }

  await fs.writeFile(path.join(distDir, 'index.html'), indexHtmlContent, 'utf-8');
  console.log('✔ dist/index.html created');

  // 4. Copy public directory contents to dist
  if (await fs.pathExists(publicDir)) {
    await fs.copy(publicDir, distDir, { overwrite: true });
    console.log('✔ Copied public directory contents to dist');
  }

  console.log('🎉 BUILD SUCCESS! dist folder is ready for Firebase deployment.');
}

runBuild().catch((err) => {
  console.error('❌ Build failed:', err);
  process.exit(1);
});
