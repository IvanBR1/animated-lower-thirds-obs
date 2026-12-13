# Animated-Lower-Thirds
Animated Lower Thirds with dockable Control Panel - OBS Tool

Adaptación v1.7.0 por Iván Bermúdez Regino, a partir del [proyecto original de NoeAL](https://github.com/noeal-dac/Animated-Lower-Thirds). La página de inicio en `http://localhost:3013/` reúne los créditos, las mejoras y los enlaces para OBS.

## Description
With this tool you can use a control panel to add and change your own lower thirds on the fly. Feel free to customize. Basic knowledge of HTML, Javascript and CSS is required.
For communication between control panel and browser layer it use BroadcastChannel API.

This project is based on [Lower thirds in HTML/CSS](https://obsproject.com/forum/resources/lower-thirds-in-html-css.928/), and [Animated lower thirds with control panel](https://obsproject.com/forum/resources/animated-lower-thirds-with-control-panel.922/).

![Lower Thirds Screenshot](https://obsproject.com/forum/attachments/screen-jpg.61515/)

### Features
- Include dynamic content to streaming app with browser support (like OBS)
- Start with four lower thirds. Use **+** below the list to add more, or the trash icon to remove one with its saved slots. At least one remains.
- Drag a header to reorder. Badges and default logo numbers follow the visible order. Settings, slots and existing Lua shortcuts stay with the original section. The Lua script provides four shortcut banks.
- Export includes the section list and order. Older backups without a list restore the original four sections.
- 10 slots for each Lower Third (Same configuration but with different title, description and logo)
- 3 predefined styles
- Highly customizable (colors, fonts, timing, automation, ...)

## Installation
1. From the project directory, run `npm start` with Node.js 22.5 or newer.
2. In OBS, use `http://localhost:3013/panel/` as the custom browser dock.
3. Add a browser source with `http://localhost:3013/visualizador/`. If the default port is busy, the server uses the next available port and prints both URLs. Use the same host and port for the dock and the source.

Before switching from `127.0.0.1` to `localhost`, export your settings from the old dock and import them at the new address. Browser storage is separate for each host and port.
4. For keyboard shortcuts, load `lower thirds/lower-thirds_hotkeys.lua` from OBS Scripts.

If you previously used local HTML files, export your settings from the old panel before switching to the HTTP URLs, then import them in the new panel. Browser storage belongs to the old origin.

The original installation video is available at https://youtu.be/tddMYWya7O0.

## Netlify

Deploy this repository with its root as the base directory. The included
`netlify.toml` publishes `public/` without a build command. For a manual
upload, drop the `public` folder, not the repository root.

## Project structure

- `public/panel/` and `public/visualizador/` contain the browser entry points.
- `public/assets/js/` contains the panel and viewer code.
- `public/common/` and `public/logos/` contain the original shared styles, libraries and logos.
- `src/server.js` serves the public directory on the local machine.
- The OBS Lua script writes the shortcut state to `public/common/js/hotkeys.js`.

### Requiriments 
Unfortunately, OBS doesn't support browser panels on MacOs. It only works on Windows, but can be used on Linux using the snap installation of OBS (More info [here](https://obsproject.com/forum/threads/installation-from-snap-26-1-2-35-gbb6b1e53f-with-most-of-the-plugins-and-features.137672/))

## Usage 
See previus features: https://youtu.be/cQ0_1GwpwB0

## Support
You can find all videotutorials on this [Youtube Channel](https://www.youtube.com/channel/UCUYiOIl-DHn8B1eRzUfDyyw)

## Translations

[Portugues (Brasil)](https://github.com/eudanielhenrique/Animated-Lower-Thirds/tree/tradu%C3%A7%C3%A3o-pt-br)</br>
[Inglês](https://github.com/noeal-dac/Animated-Lower-Thirds)

## Contributing
I am a designer and my scripting knowledge is few. I made this tool (Frankenststool) because I needed it and I want to share it. You are welcome to improve it. I am aware that many parts of the code can make any expert cry. I'm really sorry :P

## Donations
If you like the extension and you want to support the development - please consider to donate by [Paypal](https://paypal.me/noealdac). Any donations are greatly appreciated.

## License
The Animated Lower Thirds source code is made available under the [MIT license](https://github.com/noeal-dac/Animated-Lower-Thrids/blob/master/LICENSE).
