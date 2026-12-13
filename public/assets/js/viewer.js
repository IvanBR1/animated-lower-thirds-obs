//Check preview
function getUrlParameter(sParam) {
    let sPageURL = window.location.search.substring(1),
        sURLVariables = sPageURL.split('&'),
        sParameterName,
        i;

    for (i = 0; i < sURLVariables.length; i++) {
        sParameterName = sURLVariables[i].split('=');

        if (sParameterName[0] === sParam) {
            return sParameterName[1] === undefined ? true : decodeURIComponent(sParameterName[1]);
        }
    }
};

const mode = getUrlParameter('mode');

//Check mode and change de channel to receive switches orders or preview orders
if (mode == "preview") {
	document.body.classList.add('preview');
}

const bcp = new BroadcastChannel('obs-lower-thirds-channel'); //Receives from the source
const bcr = new BroadcastChannel('obs-lower-thirds-channel2'); //Send to Control Panel
const bcf = new BroadcastChannel('obs-lower-thirds-fonts');

const thirds = new Map();
const template = document.getElementById("third-template");

function animate(s, enter) {
	const el = s.element;
	el.classList.remove("animation-in", "animation-out", "hide-anim");
	void el.offsetWidth;
	el.classList.add(enter ? "animation-in" : "animation-out");
}

function render(data) {
	let s = thirds.get(data.id);
	if (!s) {
		document.body.insertAdjacentHTML("beforeend", template.innerHTML.replaceAll("{id}", data.id));
		s = {element: document.body.lastElementChild, phase: "off", elapsed: 0};
		thirds.set(data.id, s);
	}
	s.data = data;
	const el = s.element;
	const visible = (mode === "preview" ? data.preview : data.enabled) && data.name && data.info;
	el.querySelector('[id$="-name"]').textContent = data.name;
	el.querySelector('[id$="-info"]').textContent = data.info;
	const logo = el.querySelector(".logo");
	logo.classList.toggle("no-logo", !data.logo);
	const image = logo.querySelector("img");
	if (data.logo && image.getAttribute("src") !== data.logo) image.setAttribute("src", data.logo);
	for (const [key, value] of Object.entries(data.css)) el.style.setProperty("--alt-" + key, value);
	el.style.setProperty("--alt-animation-time", data.animation + "s");
	if (s.style !== data.style || s.align !== data.align) {
		if (!visible) el.classList.add("hide-anim");
		el.classList.replace(s.align || "left", data.align);
		el.classList.replace("style-" + (s.style || 1), "style-" + data.style);
		s.style = data.style;
		s.align = data.align;
	}
	if (!visible && s.phase !== "off") {
		if (s.phase === "active") animate(s, false);
		s.phase = "off";
		s.elapsed = 0;
	} else if (visible && s.phase === "off") {
		s.phase = "active";
		s.started = performance.now();
		animate(s, true);
	}
}

bcp.onmessage = ({data}) => {
	if (!Array.isArray(data.sections)) return;
	const ids = new Set(data.sections.map(item => item.id));
	for (const [id, s] of thirds) {
		if (!ids.has(id)) {
			s.element.remove();
			thirds.delete(id);
		}
	}
	data.sections.forEach(render);
};

bcf.onmessage = ({data}) => {
	const style = document.createElement("style");
	style.textContent = data.new_font_to_send;
	document.head.append(style);
};

function tick(s, now) {
	const {id, animation, active, inactive, oneshot} = s.data;
	if (s.phase === "active" || s.phase === "inactive") {
		s.elapsed = Math.floor((now - s.started) / 1000);
		const duration = s.phase === "active" ? active : inactive;
		if (s.elapsed > Math.max(duration, animation)) {
			s.phase = s.phase === "inactive" ? "active" : oneshot ? "done" : "inactive";
			s.started = now;
			s.elapsed = 0;
			animate(s, s.phase === "active");
		}
	}
	return {
		id, active: s.phase === "active" ? s.elapsed : 0,
		inactive: s.phase === "inactive" ? s.elapsed : 0,
		turnoff: s.phase === "done"
	};
}

if (mode !== "preview") {
	setInterval(() => {
		const now = performance.now();
		bcr.postMessage({sections: Array.from(thirds.values(), s => tick(s, now))});
	}, 1000);
}
bcr.postMessage({resend: true});
