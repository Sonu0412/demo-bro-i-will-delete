Medicinal Plants VR — Prototype (WebVR using A-Frame)
====================================================

What this is:
- A lightweight WebVR prototype built with A-Frame (works on desktop, mobile, and VR headsets like Google Cardboard).
- Users can look at or click plants to see a short description and hear a voice explanation (via browser SpeechSynthesis).
- Includes a simple quiz mode to reinforce learning.

Files:
- index.html  -> Main app (open in a modern browser)
- style.css   -> Minimal UI styles
- script.js   -> Interaction, TTS, quiz logic
- README.txt  -> This file

How to run:
1. Unzip the package.
2. For best experience, serve it from a local server (some browsers restrict WebVR from file://).
   - Example (Python 3): `python3 -m http.server 8000` inside the unzipped folder, then open http://localhost:8000
3. On mobile, open the URL in a browser (Chrome recommended). Use browser menu to enter 'Add to Home screen' or use VR/Cardboard mode.
4. Click 'Start Experience' then gaze at a plant or click it to hear/see info.
5. Click 'Start Quiz' to start a short quiz.

Notes & Next steps (if you want me to expand):
- Add realistic 3D models and textures for plants (Sketchfab, Unity Asset Store).
- Replace speechSynthesis with pre-recorded natural voice or integrate cloud TTS for better voice quality.
- Add progress tracking, more plants, images, animations.
- Convert to Unity + native VR build if you want support for Oculus/Meta Quest features.

