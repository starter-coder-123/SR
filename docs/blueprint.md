# **App Name**: Shree Ratnam AVA

## Core Features:

- Menu Dashboard: Display the full menu from Firestore or local JSON, allow toggling availability of items, and navigate to the Unavailable Items page.
- Unavailable Items Management: List unavailable items, allow removing items from the menu with confirmation and undo options, and provide navigation to the Voice assistant.
- Voice Interaction: Enable immediate-response voice input using the Web Speech API, supporting languages en-IN, hi-IN, and kn-IN. Transcribe speech and send it to the /chat endpoint.
- Audio Playback: Play audio responses received from the /chat endpoint as base64-encoded MP3, with interruption handling.
- Settings: Allow users to select language and set a wake word, saving these settings to local storage.
- Navigation: Implement a persistent navigation bar on every page for easy access to Dashboard, Voice assistant, and Settings.
- Intelligent Ordering Assistant: Use the LLM tool to determine the correct item(s) for an order request, including suggestions. If there is ambiguity about quantities of items to add to the order, ask the user to specify, before constructing the final order confirmation string

## Style Guidelines:

- Primary color: Light Gray (#D3D3D3) for a neutral background.
- Background color: White (#FFFFFF) to maintain a clean, minimalist aesthetic.
- Accent color: Dark Gray (#4A4A4A) to provide contrast and highlight interactive elements.
- Body and headline font: 'Inter' (sans-serif) for a modern and readable interface.
- Use simple, monochrome icons to represent menu categories and actions.
- Employ a clean, grid-based layout for the menu dashboard to ensure easy navigation.
- Incorporate subtle animations for state changes, such as toggling availability or confirming actions.