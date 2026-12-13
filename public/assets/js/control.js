/**
 *
 * DEFAULT VALUES
 *
 */
const default_style = 1;
const default_size = 24;
const default_margin_h = 4;
const default_margin_v = 4;

const default_inverse_ratio = 9;
const default_line_spacing = 0;

const default_logo = true;
const default_logo_size = 0;
const default_logo_size_em = 3.5;
const default_shadow = false;
const default_shadow_amount = 5;
const default_shadow_amount_em = 0.5;
const default_background = true;
const default_style_color_1 = '#D54141';
const default_style_color_2 = '#222222';

const default_corners = 0;
const default_border_thickness = false;
const default_border_thickness_amount = 0;
const default_border_color = false;
const default_style_color_3 = '#D54141';
const default_style_color_4 = '#222222';

const default_name_transform = true;
const default_name_weight = true;
const default_name_style = false;
const default_name_color = '#F2F2F2';

const default_info_transform = false;
const default_info_weight = false;
const default_info_style = false;
const default_info_color = '#8A8A8A';

function loadDefaultValues(root = document) {
	$(root).find("[id^=alt-][id$=-style]").val(default_style);
	$(root).find("[id^=alt-][id$=-size]").val(default_size);
	$(root).find("[id^=alt-][id$=-margin-h]").val(default_margin_h);
	$(root).find("[id^=alt-][id$=-margin-v]").val(default_margin_v);

	$(root).find("[id^=alt-][id$=-inverse-ratio]").val(default_inverse_ratio);
	$(root).find("[id^=alt-][id$=-line-spacing]").val(default_line_spacing);

	$(root).find("[id^=alt-][id$=-logo]").prop('checked', default_logo);
	$(root).find("[id^=alt-][id$=-logo-size]").val(default_logo_size);
	$(root).find("[id^=alt-][id$=-shadow]").prop('checked', default_shadow);
	$(root).find("[id^=alt-][id$=-shadow-amount]").val(default_shadow_amount);
	$(root).find("[id^=alt-][id$=-background]").prop('checked', default_background);
	$(root).find("[id^=alt-][id$=-style-color-1]").val(default_style_color_1);
	$(root).find("[id^=alt-][id$=-style-color-2]").val(default_style_color_2);

	$(root).find("[id^=alt-][id$=-corners]").val(default_corners);
	$(root).find("[id^=alt-][id$=-border-thickness]").prop('checked', default_border_thickness);
	$(root).find("[id^=alt-][id$=-border-thickness-amount]").val(default_border_thickness_amount);
	$(root).find("[id^=alt-][id$=-border-color]").prop('checked', default_border_color);
	$(root).find("[id^=alt-][id$=-style-color-3]").val(default_style_color_3);
	$(root).find("[id^=alt-][id$=-style-color-4]").val(default_style_color_4);

	$(root).find("[id^=alt-][id$=-name-transform]").prop('checked', default_name_transform);
	$(root).find("[id^=alt-][id$=-name-weight]").prop('checked', default_name_weight);
	$(root).find("[id^=alt-][id$=-name-style]").prop('checked', default_name_style);
	$(root).find("[id^=alt-][id$=-name-color]").val(default_name_color);

	$(root).find("[id^=alt-][id$=-info-transform]").prop('checked', default_info_transform);
	$(root).find("[id^=alt-][id$=-info-weight]").prop('checked', default_info_weight);
	$(root).find("[id^=alt-][id$=-info-style]").prop('checked', default_info_style);
	$(root).find("[id^=alt-][id$=-info-color]").val(default_info_color);
}


var bc = new BroadcastChannel('obs-lower-thirds-channel'); //Send to browser source
var bcr = new BroadcastChannel('obs-lower-thirds-channel2'); //Receives from the source
var bcf = new BroadcastChannel('obs-lower-thirds-fonts'); //Send custom fonts


var slotDeleted = false;

var new_font_to_send;

$(document).on("click", ".accordion", function () {
		this.classList.toggle("active");
		var hidable = this.nextElementSibling;
		if (hidable.style.maxHeight) {
			hidable.style.maxHeight = null;
		} else {
			hidable.style.maxHeight = hidable.scrollHeight + "px";
		}
});

var more = document.getElementsByClassName("more");
for (var i = 0; i < more.length; i++) {
	more[i].onclick = function () {
		this.classList.toggle("active");
		var hideMore = this.nextElementSibling;
		if (hideMore.style.maxHeight) {
			hideMore.style.maxHeight = null;
		} else {
			hideMore.style.maxHeight = hideMore.scrollHeight + "px";

			//Increase the heigh of the main settings panel
			var hidable = document.getElementById("global-configuration").style.maxHeight;
			hidable = Number(hidable.replace(/px/g, ''));
			document.getElementById("global-configuration").style.maxHeight = hidable + hideMore.scrollHeight + "px";
		}
	}
}

function updateMoreMaxHeight() {
	const element = document.getElementsByClassName("more")[0];
	if ($('#more-settings').css('max-height') != "0px") {
		var hideMore = element.nextElementSibling;
		hideMore.style.maxHeight = hideMore.scrollHeight + "px";

		//Increase the heigh of the main settings panel
		var hidable = document.getElementById("global-configuration").style.maxHeight;
		hidable = Number(hidable.replace(/px/g, ''));
		document.getElementById("global-configuration").style.maxHeight = hidable + hideMore.scrollHeight + "px";
	}
}

////////////////////

//Load the theme style
var theme = localStorage.getItem('theme') ? localStorage.getItem('theme') : 'dark';
$('head').append('<link rel="stylesheet" href="../common/css/themes/' + theme + '/theme.css"/>');

function changeTheme(newTheme) {
	$('link[href="../common/css/themes/' + theme + '/theme.css"]').remove();
	var head= document.getElementsByTagName('head')[0];
	var link= document.createElement('link');
	link.rel= "stylesheet";
	link.href= "../common/css/themes/" + newTheme + "/theme.css";
	head.appendChild(link);
	theme = newTheme;
}

//Theme options to settings
var themes = ['acri', 'dark', 'rachni'];

$.each(themes, function(i) {
	var $selected = '';

	if(themes[i] == theme) {
		$selected = 'selected';
	}

	$('#alt-main-config-content #theme').append('<option name="' + themes[i] + '"' + $selected + '>' + themes[i] + '</option>');
});

//////////////////

//Font options to settings
var fontlist_names = ["'Open Sans', sans-serif", "'Poppins', sans-serif", "'Raleway', sans-serif", "'Anonymous Pro', monospace", "'Patua One', cursive", "'Abril Fatface', cursive", "'Lora', serif", "'Cookie', cursive", "'Oleo Script', cursive", "'Kalam', cursive", "'Fredoka One', cursive"];
var fontlist_urls = [];


//Load the list of stored Custom Fonts in the Main settings
		    if(localStorage.getItem("customFonts") == null){
	customFonts = 0;
} else {
	customFonts = Number(localStorage.getItem("customFonts"));
}

for (var i = 0; i < customFonts; i++) {
	font_number = i + 1;
	$('#custom-font-list ul').append('<li><div class="font-name-added slot-storable" id="font-name-added-' + font_number + '"></div><div class="font-url-added slot-storable" id="font-url-added-' + font_number + '"></div><div class="delete-font"><div class="icon icon-trash"></div></div></li>');
}

//On load
function updateCustomFontList() {
		//Update the fontlist array (name and urls)
		$('#custom-font-list ul li').each(function(){
			var font_name_to_add = $(this).children('.font-name-added').text();
			var font_url_to_add = $(this).children('.font-url-added').text();
			fontlist_names.push(font_name_to_add);
			fontlist_urls.push(font_url_to_add);
		});

		//Refresh the font list
		$.each(fontlist_names, function(i) {

			var fontlist_shortname = fontlist_names[i].substring(
				fontlist_names[i].lastIndexOf("*'") + 2,
				fontlist_names[i].lastIndexOf("',")
			);

			$('.font-storable').each(function(){
				$(this).append('<option value="' + fontlist_names[i] + '">' + fontlist_shortname + '</option>');
			});

		});

		//Load the font stored in the localstorage
		$('.font-storable').each(function(){
			var id = $(this).attr('id');
			if(localStorage.getItem(id)){
				$("#" + id).val(localStorage.getItem(id));
			}
			//If option doesn't exist check the first
			if(fontlist_names.includes(localStorage.getItem(id)) == false){
				$("#" + id).val("'Open Sans', sans-serif");
			}
    				});

		//Call function to send to the source
		// function_send_font();

}

//Add Custom Fonts to the panel Selectors
function AddNewFont(font_name, font_url) {
	//Add to array
	fontlist_names.push(font_name);
	fontlist_urls.push(font_url);

	var font_name_shortname = font_name.substring(
		font_name.lastIndexOf("*'") + 2,
		font_name.lastIndexOf("',")
	);

	$('.font-storable').each(function(){
		$(this).append('<option value="' + font_name + '">' + font_name_shortname + '</option>');
	});

	function_send_font();

}

//Remove Custom Fonts to the panel Selectors
function removeFont(font_name, font_url) {
	//Remove from the array
	fontlist_names = jQuery.grep(fontlist_names, function(value) {
	return value != font_name;
	});
	fontlist_urls = jQuery.grep(fontlist_urls, function(value) {
	return value != font_url;
	});

	var font_name_shortname = font_name.substring(
		font_name.lastIndexOf("*'") + 2,
		font_name.lastIndexOf("',")
	);

	$('.font-storable').each(function(){
		$(this).children('option[value="' + font_name + '"]').remove();
	});
}


//Add new Font
$('#add-new-font').click(function() {
	var howMany = $('#custom-font-list ul li').length;
	howMany += 1;
	var font_name_to_add = $('#new-font-name').val();
	var font_url_to_add = $('#new-font-url').val();
	if (font_name_to_add && font_url_to_add){
		$("#new-font-name").val("");
		$("#new-font-url").val("");

		//Clean font name to add whit no "font-family" or ";"
		var font_name_to_add_clean = font_name_to_add.replace("font-family: ", "");
		var font_name_to_add_clean = font_name_to_add_clean.replace(";", "");

		//Clean font name to add whit no "font-family" or ";"
		var font_url_to_add_clean = font_url_to_add.replace("<style> ", "");
		var font_url_to_add_clean = font_url_to_add_clean.replace(" </style>", "");


		$('#custom-font-list ul').append('<li><div class="font-name-added slot-storable" id="font-name-added-' + howMany + '">' + font_name_to_add_clean + '</div><div class="font-url-added slot-storable" id="font-url-added-' + howMany + '">' + font_url_to_add_clean + '</div><div class="delete-font"><div class="icon icon-trash"></div></div></li>');
		AddNewFont(font_name_to_add_clean, font_url_to_add_clean);

		//Increase the heigh of the main settings panel
		var hidable = document.getElementById("global-configuration").style.maxHeight;
		hidable = Number(hidable.replace(/px/g,''));
		document.getElementById("global-configuration").style.maxHeight = hidable + 28 + "px";
		document.getElementById("more-settings").style.maxHeight = hidable + 28 + "px";

		//Update the amount of custom fonts (+1)
		id = "customFonts";
		localStorage.setItem(id, howMany);

		//Save localStorage
		localStorage.setItem('font-name-added-' + howMany, font_name_to_add_clean);
		localStorage.setItem('font-url-added-' + howMany, font_url_to_add_clean);
	}
});

//Remove Font
$('#custom-font-list ul').on('click', 'li > .delete-font', function(e) {
	var howMany = $('#custom-font-list ul li').length;
	howMany -= 1;

	var font_name_to_remove = $(this).closest('li').children('.font-name-added').text();
	var font_url_to_remove = $(this).closest('li').children('.font-url-added').text();

	$(this).closest('li').remove();

	removeFont(font_name_to_remove, font_url_to_remove);

	//Update the amount of custom fonts (-1)
	id = "customFonts";
	localStorage.setItem(id, howMany);

	//Clean localStorage of fonts that are no longer used.
	for (var i = 20; i > howMany; i--) {
		localStorage.removeItem('font-name-added-' + i);
		localStorage.removeItem('font-url-added-' + i);
	}
});

//<Rename> de IDs of Font to correct store
$('#custom-font-list ul').on('click', 'li', function(e) {
	$('#custom-font-list ul li').each(function(i) {
		i++;
		var font_name_added = 'font-name-added-' + i;
		var font_url_added = 'font-url-added-' + i;

		$(this).children('.font-name-added').attr('id', font_name_added);
		$(this).children('.font-url-added').attr('id', font_url_added);

		localStorage.setItem(font_name_added, $('#' + font_name_added).text());
		localStorage.setItem(font_url_added, $('#' + font_url_added).text());
	});
});


// Stable IDs keep settings, slots and OBS hotkeys together across reorders.
const sections = new Map();
const list = document.getElementById("sortable");
const logos = document.querySelector(".logos-options .settings-inputs");
const sectionKey = /^(?:alt-\d+-|lower-thirds-switch\d+$)/;

function readOrder(data) {
	const ids = data.sectionOrder !== undefined ? JSON.parse(data.sectionOrder) :
		(data.sorted ? new URLSearchParams(data.sorted).getAll("alt[]").map(Number) : [1, 2, 3, 4]);
	if (!Array.isArray(ids) || !ids.length || ids.some(id => !Number.isSafeInteger(id) || id < 1)
		|| new Set(ids).size !== ids.length) {
		throw new Error("Orden de apartados inválido.");
	}
	return ids;
}

function renderSection(id) {
	const prefix = "#alt-" + id + "-";
	const markup = key => document.getElementById(key).innerHTML.replaceAll("{id}", id);
	list.insertAdjacentHTML("beforeend", markup("third-template"));
	logos.insertAdjacentHTML("beforeend", markup("logo-template"));
	const card = list.lastElementChild;
	const logo = logos.lastElementChild;
	const src = "../logos/logo_" + (id <= 4 ? id : 1) + ".png";
	logo.querySelector("img").setAttribute("src", src);
	card.querySelector(".alt-logo-preview").setAttribute("src", src);
	const fields = ["memory-slots", "name", "info", "logo-preview"].map(key => prefix + key);
	const section = {id, card, logo, fields, active: 0, inactive: 0};
	sections.set(id, section);
	memorySlotsSystem(...fields);
	$(prefix + "clean-inputs").click(() => {
		$(fields[1] + "," + fields[2]).val("").change();
		$(fields[3]).attr("src", $(prefix + "logo-default").attr("src")).change();
	});
	return section;
}

function updateOrder() {
	const ids = Array.from(list.children, card => Number(card.id.slice(4)));
	localStorage.setItem("sectionOrder", JSON.stringify(ids));
	localStorage.removeItem("sorted");
	ids.forEach((id, index) => {
		const {card, logo} = sections.get(id);
		card.querySelector(".alt-number-icon").textContent = index + 1;
		logo.querySelector(".logo-numbers").textContent = index + 1;
		logos.append(logo);
		const title = card.querySelector(".renameable");
		if (!localStorage.getItem(title.id)) title.textContent = "Lower Third " + (index + 1);
	});
	if (document.querySelector("#global-configuration").style.maxHeight) updateMoreMaxHeight();
}

for (const id of readOrder(localStorage)) renderSection(id);
updateOrder();
$("#sortable").sortable({handle: ".drag-handle", update: updateOrder}).disableSelection();

const removeDialog = document.getElementById("remove-third-dialog");
let pendingRemoval;
$(list).on("click", ".remove-third", function (event) {
	event.stopPropagation();
	if (sections.size <= 1) return;
	const card = this.closest(".sortees");
	pendingRemoval = Number(card.id.slice(4));
	document.getElementById("remove-third-title").textContent = card.querySelector(".renameable").textContent;
	removeDialog.returnValue = "";
	removeDialog.showModal();
});
removeDialog.addEventListener("close", () => {
	const id = pendingRemoval;
	const section = sections.get(id);
	if (removeDialog.returnValue !== "delete" || !section || sections.size <= 1) return;
	sections.delete(id);
	$(section.card).remove();
	$(section.logo).remove();
	for (const key of Object.keys(localStorage)) {
		if (key.startsWith("alt-" + id + "-") || key === "lower-thirds-switch" + id) localStorage.removeItem(key);
	}
	updateOrder();
	refreshData();
});

document.getElementById("add-third").onclick = () => {
	let id = 1;
	while (sections.has(id)) id++;
	const {card, logo} = renderSection(id);
	loadDefaultValues(card);
	const font = card.querySelector(".font-storable");
	for (const option of list.querySelector(".font-storable").options) font.add(option.cloneNode(true));
	jscolor.install(card);
	saveData($(card).add(logo));
	applyTooltips();
	updateOrder();
	refreshData();
	$(list).sortable("refresh");
	card.scrollIntoView({block: "nearest"});
};

$(document).on("click", ".twin-checkbox", function () {
	$(this).closest(".grid-row").find(".twin-checkbox").prop("checked", this.checked);
});
$(list).on("dblclick", ".renameable", function () {
	const title = $(this);
	const old = title.text();
	const input = $("<input type='text' maxlength='40'>").val(old);
	title.empty().append(input);
	input.one("blur", () => title.text(input.val().trim() || old).change());
	input.on("keydown", e => { if (e.key === "Enter") input.blur(); });
	input.focus().select();
});

function checkSwitches() {
	const master = document.getElementById("lower-thirds-masterswitch").checked;
	document.getElementById("alt-main-config-content").classList.toggle("active", master);
	for (const s of sections.values()) {
		const enabled = document.getElementById("lower-thirds-switch" + s.id).checked;
		const active = enabled && master && !s.inactive && s.name && s.info;
		s.card.firstElementChild.className = enabled ? (active ? "active" : "inactive") : "";
		if (active) s.jump = true;
		else if (master && (enabled || s.turnoff) && s.autoload && s.jump) {
s.jump = false;
jumpNextSlot(...s.fields, s.waiting);
		}
	}
}

const hotkeys = new Map();
function watchHotkey(key, action) {
	if (hotkeys.has(key) && hotkeys.get(key) !== window[key]) action();
	hotkeys.set(key, window[key]);
}
function checkHotkeys() {
	const toggle = selector => $(selector).prop("checked", (_, old) => !old).change();
	watchHotkey("hotkeyMasterSwitch", () => toggle("#lower-thirds-masterswitch"));
	// The original Lua script exposes four banks of ten shortcuts.
	for (let id = 1; id <= 4; id++) {
		const s = sections.get(id);
		watchHotkey("hotkeySwitch" + id, () => { if (s) toggle("#lower-thirds-switch" + id); });
		for (let i = 1; i <= 10; i++) {
watchHotkey("hotkeyAlt" + id + "Slot" + i, () => {
	if (!s) return;
	const fields = s.fields.slice(1);
	const values = fields.map(key => $(key.replace("-preview", "") + "-" + i).text());
	if (values[0] && values[1]) loadSlot(...fields, ...values, 0);
});
		}
	}
}
checkHotkeys();
function updateHotkeys() {
    src = '../common/js/hotkeys.js';
    $('script[src="' + src + '"]').remove();
    var head= document.getElementsByTagName('head')[0];
		    	var script= document.createElement('script');
		    	script.src= src;
		    	head.appendChild(script);
}
function openResetPopup() {
	document.getElementById("reset-all").classList.remove("hide");
}
function okResetPopup() {
	localStorage.clear(); //To clear data fields

	location.reload();
}

function cancelResetPopup() {
	document.getElementById("reset-all").classList.add("hide");
}

//Export popup info
function openExportPopup() {
	document.getElementById("export-data").classList.remove("hide");
}
function okExportPopup() {
	document.getElementById("export-data").classList.add("hide");
}

//Load new logo image
function showPreview(element){
	if(element.files.length > 0){
		var src = URL.createObjectURL(element.files[0]);
		var preview = document.getElementById("logo-file-preview");
		document.getElementById("file-preview").classList.remove("no-image");
		preview.src = src;
		preview.style.display = "block";
	}
}

function openLogoPopup(logo, logo_default) {
	document.getElementById("select-image").classList.remove("hide");
	document.getElementById("file-preview").classList.remove("no-image");
	var preview_to_change = $("#" + logo).attr("src");
	var preview = document.getElementById("logo-file-preview");
	preview.src = preview_to_change;
	preview.style.display = "block";
	$("#logo-file").val("");

	//Config ok button
	$(".btn-ok").attr("onclick", "okLogoPopup('" + logo + "', '" + logo_default + "')");

	//Hide remove button if it's a default logo
	if (logo == logo_default){
		$(".btn-remove").attr('style','display: none');
	} else {
		$(".btn-remove").attr('style','display: block');
	}
}

//OK button
function okLogoPopup(logo, logo_default) {
	var src = document.getElementById("logo-file").files[0];
	var popup_preview = $("#logo-file-preview").attr("src");
	var preview = document.getElementById(logo);
	var alt_logo_preview = logo_default.replace("-default", "-preview");

	if(src){
		preview.src = "../logos/" + src.name;
		$(preview).change();
		//Change the lt logo if it use default
		if (logo == logo_default && $("#" + alt_logo_preview).hasClass('default')){
			$("#" + alt_logo_preview).attr("src", "../logos/" + src.name).change();
		}
	} else {
		if (!popup_preview) {
			var alt_logo_default = $("#" + logo_default).attr("src");
			preview.src = alt_logo_default;
			$(preview).change();
		}
	}

	document.getElementById("select-image").classList.add("hide");
}

//Cancel button
function cancelLogoPopup() {
	document.getElementById("select-image").classList.add("hide");
}

function removeLogoPopup() {
	var preview = document.getElementById("logo-file-preview");
	document.getElementById("file-preview").classList.add("no-image");
	$("#logo-file").val("");
	preview.src = "";
	preview.style.display = "none";
}

function checkLogos() {
	$(".alt-logo-preview").each(function(){
		check_logo_id = $(this).attr('id');
		check_default_logo_id = check_logo_id.replace("-preview", "-default");
		check_is_default_logo = ($("#" + check_logo_id).attr("src") == $("#" + check_default_logo_id).attr("src"))? true : false;

		if (check_is_default_logo) {
			$("#" + check_logo_id).addClass('default');
		} else {
			$("#" + check_logo_id).removeClass('default');
		}
	});
}

//Memory Slots System
function checkSlots (memory_slot, name, info, logo) {
	$("ul" + memory_slot + " li").each(function(){
		const check_slot_id = $(this).attr('id');
		const check_name_id = $(this).children('.stored-name').attr('id');
		const check_info_id = $(this).children('.stored-info').attr('id');
		const check_logo_id = $(this).children('.stored-logo').attr('id');
		const check_is_default_logo = $(logo).hasClass('default');
		const name_value = $(this).children('.stored-name').text();
		const info_value = $(this).children('.stored-info').text();
		const logo_value = $(this).children('.stored-logo').text();

		let check_slot_id_element = document.getElementById(check_slot_id);

		//If stored data has no logo, set to default
		if (name_value && info_value && !logo_value) {
			$(this).children('.stored-logo').text("default");
		}
		if ($('#' + check_name_id).is(':empty') && $('#' + check_info_id).is(':empty') && $('#' + check_logo_id).is(':empty')){
			check_slot_id_element.classList.remove("stored");
		} else {
			check_slot_id_element.classList.add("stored");
		}
		//Check active slots
		if ($(name).val() == name_value && $(info).val() == info_value && ($(logo).attr("src") == logo_value || (check_is_default_logo && logo_value == "default"))){
			if(name_value && info_value && logo_value){
				check_slot_id_element.classList.add("active-slot");
				check_slot_id_element.classList.remove("next-to-load");
			}
		} else {
			check_slot_id_element.classList.remove("active-slot");
		}

		//Check if it has default logo
		if (logo_value && logo_value != "default"){
			check_slot_id_element.classList.add("custom-logo");
		} else {
			check_slot_id_element.classList.remove("custom-logo");
		}

	});
}

function memorySlotsSystem (memory_slot, name, info, logo) {
	let slot_id, name_id, info_id, logo_id, default_logo, is_default_logo;
	$("ul" + memory_slot + " li").mousedown(function(e){
		slot_id = $(this).attr('id');
		name_id = $(this).children('.stored-name').attr('id');
		info_id = $(this).children('.stored-info').attr('id');
		logo_id = $(this).children('.stored-logo').attr('id');
		default_logo = logo.replace("-preview", "-default");
		is_default_logo = ($(logo).attr("src") == $(default_logo).attr("src")) ? true : false;
		clearTimeout(this.downTimer);
		this.downTimer = setTimeout(function() {
			    //Delete
			if (!document.getElementById(slot_id)) return;
				document.getElementById(slot_id)?.classList.add("delete");
				$('#' + name_id)[0].textContent = "";
				$('#' + info_id)[0].textContent = "";
				$('#' + logo_id)[0].textContent = "";
				slotDeleted = true;
		}, 600);
	}).mouseup(function(e) {
		clearTimeout(this.downTimer);
	    document.getElementById(slot_id).classList.remove("delete");
		if (!slotDeleted){
			if ($('#' + name_id).is(':empty') && $('#' + info_id).is(':empty') && $('#' + logo_id).is(':empty')){
					//Save
					const name_to_save = $(name + ":text").val();
					const info_to_save = $(info + ":text").val();
					const logo_to_save = $(logo).attr("src");
					if (name_to_save && info_to_save){
						$('#' + name_id)[0].textContent = name_to_save;
						$('#' + info_id)[0].textContent = info_to_save;
						if (is_default_logo){
							$('#' + logo_id)[0].textContent = "default";
						} else {
							$('#' + logo_id)[0].textContent = logo_to_save;
						}
					}
				} else {
					//Load
					const name_to_load = $(this).children('#' + name_id).text();
					const info_to_load = $(this).children('#' + info_id).text();
					const logo_to_load = $(this).children('#' + logo_id).text();
					const defaul_logo_to_load = $(default_logo).attr("src");
					$(name + ":text").val(name_to_load).change();
					$(info + ":text").val(info_to_load).change();
					if (logo_to_load == "default"){
						$(logo).attr("src", defaul_logo_to_load).change();
					} else {
						$(logo).attr("src", logo_to_load).change();
					}

					//Switch ON the panel if the autotrigger is ON
					const slot_number_called = $(this).children('.slot-number').text();
					const auto_trigger = slot_id.replace("-slot-" + slot_number_called, "-autotrigger");
					let alt_switch = slot_id.replace("alt-", "");
					alt_switch = alt_switch.replace("-slot-" + slot_number_called, "");
					if (document.getElementById(auto_trigger).checked  && $("#lower-thirds-switch" + alt_switch).is(':not(:checked)')) {
						$("#lower-thirds-switch" + alt_switch).prop('checked', true).change();
					}
				}
		} else {
				slotDeleted = false;
		}
		$(this).children('.slot-storable').change();
	});
}
//////////////////////////////////////

function jumpNextSlot(memory_slot, name, info, logo, alt_waiting_time) {
	let find_next = false;
	let find_first = false;
	let first_stored_slot;
	let next_slot_num;
	let to_load = 0;

	const name_loaded = $(name + ":text").val();
	const info_loaded = $(info + ":text").val();
	const logo_loaded = $(logo).attr("src");

	//Find actual and search the next slot to load
	$("ul" + memory_slot + " li").each(function(){
		const name_id = $(this).children('.stored-name').attr('id');
		const info_id = $(this).children('.stored-info').attr('id');
		const logo_id = $(this).children('.stored-logo').attr('id');
		const name_value = $(this).children('.stored-name').text();
		const info_value = $(this).children('.stored-info').text();
		const logo_value = $(this).children('.stored-logo').text();
		const slot_number = Number($(this).children('.slot-number').text());

		const loadedSlot = (name_loaded == name_value && info_loaded == info_value && (logo_loaded == logo_value || $(logo).hasClass(logo_value))) ? true : false;
		const emptySlot = ($('#' + name_id).is(':empty') && $('#' + info_id).is(':empty') && $('#' + logo_id).is(':empty')) ? true : false;

		if(!find_first && !emptySlot) {
			find_first = true;
			first_stored_slot = slot_number;
		}
		if (loadedSlot) {
			find_next = true;
			const loaded_slot_num = slot_number;
			next_slot_num = loaded_slot_num + 1;
		}

		if (find_next && slot_number == next_slot_num && !emptySlot) {
			find_next = false;
			to_load = slot_number;
		}
		if (find_next && (next_slot_num > 10 || emptySlot)) {
			find_next = false;
			to_load = first_stored_slot;
		}
	});

	// Si hay un slot para cargar
	if (to_load && to_load > 0) {
		$("ul" + memory_slot + " li:nth-child("+to_load+")").each(function () {
			const slot_id = ($(this).attr('id'));
			const name_id = $(this).children('.stored-name').attr('id');
			const info_id = $(this).children('.stored-info').attr('id');
			const logo_id = $(this).children('.stored-logo').attr('id');

			const name_to_load = $(this).children('#' + name_id).text();
			const info_to_load = $(this).children('#' + info_id).text();
			const logo_to_load = $(this).children('#' + logo_id).text();

			loadSlot(name, info, logo, name_to_load, info_to_load, logo_to_load, alt_waiting_time, false);
			$('#' + slot_id).addClass('next-to-load');
		});
	}
}

//////////////////////////////////////

function loadSlot(name, info, logo, name_to_load, info_to_load, logo_to_load, alt_waiting_time, from_hotkey = true) {
	const target = $(name)[0];
	setTimeout(function (){
		if (!target?.isConnected) return;
		const default_logo = logo.replace("-preview", "-default");
		const default_logo_value = $(default_logo).attr("src");

		$(name + ":text").val(name_to_load);
		$(info + ":text").val(info_to_load);
		if (logo_to_load == "default") {
			logo_to_load = default_logo_value;
		}
		$(logo).attr("src", logo_to_load);
		refreshData();
	}, alt_waiting_time * 1000);

	//Switch ON the panel if the autotrigger is ON
	let auto_trigger = name.replace("#", "");
	auto_trigger = auto_trigger.replace("-name", "-autotrigger");
	let alt_switch = name.replace("#alt-", "");
	alt_switch = alt_switch.replace("-name", "");

	if (from_hotkey && document.getElementById(auto_trigger).checked && $("#lower-thirds-switch" + alt_switch).is(':not(:checked)')) {
		$("#lower-thirds-switch" + alt_switch).prop('checked', true).change();
	}
}

//////////////////////////////////////
///////////////////////////////////////

//Open Preview screen
$("#toggle-preview").click(function(){
	document.getElementById("toggle-preview").classList.toggle("active");
	document.getElementById("alt-preview").classList.toggle("active");
	if (document.getElementById("alt-panel").style.marginBottom == "0px") {
		document.getElementById("alt-panel").style.marginBottom = "220px";
	} else {
		document.getElementById("alt-panel").style.marginBottom = "0px";
	}
});

///////////////////////////////////////

bcr.onmessage = ({data}) => {
	if (data.resend) {
		refreshData();
		function_send_font();
		return;
	}
	for (const status of data.sections || []) {
		const s = sections.get(status.id);
		if (!s) continue;
		Object.assign(s, status);
		const prefix = "alt-" + s.id + "-";
		document.getElementById(prefix + "active-time-monitor").textContent = s.active;
		document.getElementById(prefix + "inactive-time-monitor").textContent = s.inactive;
		if (s.turnoff) $("#lower-thirds-switch" + s.id + ":checked").prop("checked", false).change();
	}
	checkSwitches();
};

function readSection(s, global) {
	const id = s.id;
	const prefix = "alt-" + id + "-";
	const field = key => document.getElementById(prefix + key);
	const checked = key => field(key).checked;
	const value = key => field(key).value;
	const style = value("style");
	const center = field("align-center");
	center.disabled = style === "1" || style === "3";
	if (center.disabled && center.checked) $(field("align-left")).prop("checked", true).change();
	const logo = field("logo");
	logo.disabled = style === "2" || style === "4";
	if (logo.disabled && logo.checked) $(logo).prop("checked", false).change();
	field("logo-size").disabled = style === "3";
	$(field("style-border-color-appearance")).children().eq(2).toggleClass("disabled", style === "1");
	const lock = checked("lock-active");
	const oneshot = checked("oneshot");
	const border = checked("border-color");
	const background = checked("background");
	const shadows = checked("shadows");
	const animation = value("animation-time");
	const active = lock ? Infinity : value("active-time");
	const inactive = value("inactive-time");
	const ratio = Number(value("inverse-ratio")) * 0.1;
	$(field("active-time")).toggleClass("disable", lock);
	$(field("inactive-time")).toggleClass("disable", oneshot);
	$(field("custom-times")).children(".icon-btn").toggleClass("active", Boolean(animation || active || inactive || oneshot));
	$(field("logo-size")).toggleClass("disable", !logo.checked);
	$(field("logo-preview")).parent().toggleClass("hide", !logo.checked);
	$(field("style-color-appearance")).toggleClass("disable", !background);
	$(field("style-border-color-appearance")).toggleClass("disable", !border);
	$(field("border-thickness-amount")).toggleClass("disable", !border);
	$(field("shadow-amount")).toggleClass("disable", !shadows);
	s.name = value("name");
	s.info = value("info");
	s.autoload = checked("autoload");
	s.waiting = animation || global.animation;
	const css = {
		size: value("size") + "px",
		"margin-h": value("margin-h") + "rem",
		"margin-v": value("margin-v") + "rem",
		"line-spacing": value("line-spacing") * 0.1 + "em",
		"name-size": (1 + ratio) + "em",
		"info-size": (2 - ratio) + "em",
		font: value("font"),
		"logo-size": (value("logo-size") * 0.25 + 3.5) + "em",
		corners: value("corners") * 0.25 + "em",
		border_thickness_amount: (border ? value("border-thickness-amount") * 0.1 : 0) + "rem",
		background: /,0\)$/.test(value("style-color-2")) ? "0" : "1",
		shadows: shadows ? "0.1rem 0.1rem 0.2rem rgba(0,0,0," + value("shadow-amount") * 0.1 + ")" : "none"
	};
	css["shadows-graph"] = background ? css.shadows : "none";
	for (const key of ["name", "info"]) {
		css[key + "-color"] = value(key + "-color");
		css[key + "-transform"] = checked(key + "-transform") ? "uppercase" : "none";
		css[key + "-weight"] = checked(key + "-weight") ? "bold" : "lighter";
		css[key + "-style"] = checked(key + "-style") ? "italic" : "normal";
	}
	for (let i = 1; i <= 4; i++) {
		const key = "style-color-" + i;
		css[key] = (i <= 2 ? background : border) ? value(key) : "transparent";
	}
	return {
		id, style, css, name: s.name, info: s.info,
		align: s.card.querySelector(".align-toggle input:checked")?.value || "left",
		logo: logo.checked ? field("logo-preview").getAttribute("src") : null,
		enabled: global.master && document.getElementById("lower-thirds-switch" + id).checked,
		preview: checked("preview"),
		animation: Number(s.waiting),
		active: Number(active || global.active),
		inactive: Number(inactive || global.inactive),
		oneshot: oneshot || (global.oneshot && !inactive)
	};
}

function function_send() {
	const lock = $("#global-lock-active").prop("checked");
	const global = {
		master: $("#lower-thirds-masterswitch").prop("checked"),
		animation: $("#global-animation-time").val() || 4,
		active: lock ? Infinity : $("#global-active-time").val() || 25,
		inactive: $("#global-inactive-time").val() || 420,
		oneshot: $("#global-oneshot").prop("checked")
	};
	$("#global-active-time").toggleClass("disable", lock);
	$("#global-inactive-time").toggleClass("disable", global.oneshot);
	const positions = $("#set-switch-position").prop("checked");
	$(".switch, .drag-handle, .main-title").toggleClass("switch-left", positions);
	$("#alt-preview, .preview-btn").toggleClass("hide", !$("#set-preview").prop("checked"));
	$(".slot-number").toggleClass("hide", $("#set-slot-numbers").prop("checked"));
	const tooltips = $("#set-tooltips").prop("checked");
	$(".panel-bottom li").each(function () {
		const name = $(this).children(".stored-name").text();
		const info = $(this).children(".stored-info").text();
		const tip = $(this).children(".tooltiptext");
		if (!tooltips || !name || !info) tip.remove();
		else if (!tip.length) {
$("<span class='tooltiptext'>").text(name).append("<br>", document.createTextNode(info),
	"<hr><p>Click and hold to delete.</p>").prependTo(this);
		}
	});
	bc.postMessage({sections: Array.from(sections.values(), s => readSection(s, global))});
}
//Send New Fonts to source
function function_send_font() {
	$.each(fontlist_urls, function(i) {
		new_font_to_send = fontlist_urls[i];
		bcf.postMessage({new_font_to_send});
	});
}

//Read a JSON settings backup, including legacy TXT exports.
document.getElementById('importFile').onchange = function(){
	var file = this.files[0];
	if (!file) return;
	var reader = new FileReader();
	reader.onload = function(){
		try {
			writeLocalStorage(this.result);
		} catch (error) {
			alert("No se pudo importar la configuración: " + error.message);
		}
	};
	reader.onerror = function(){ alert("No se pudo leer el archivo de configuración."); };
	reader.readAsText(file);
	this.value = "";
};

function openTab(element, cityName) {
	// Declare all variables
	var i, tabcontent, tablinks;

	// Get all elements with class="tabcontent" and hide them
	tabcontent = document.getElementsByClassName("tabcontent");
	for (i = 0; i < tabcontent.length; i++) {
		tabcontent[i].style.display = "none";
	}

	// Get all elements with class="tablinks" and remove the class "active"
	tablinks = document.getElementsByClassName("tablinks");
	for (i = 0; i < tablinks.length; i++) {
		tablinks[i].className = tablinks[i].className.replace(" active", "");
	}

	// Show the current tab, and add an "active" class to the button that opened the tab
	document.getElementById('tab-'+cityName).style.display = "block";
	element.className += " active";
	updateMoreMaxHeight()
}

//Create Tooltips to show settings info
function applyTooltips (){
	const tooltip = {
		"global_animation_time" : "Length of the in and out animation.<br>Default: 4 sec.",
		"global_active_time" : "How long the LT is active.<br>Default: 25 sec.",
		"global_inactive_time" : "How long the LT is inactive.<br>Default: 420 sec." ,
		"lock_active" : "Lock the active state: Always active.",
		"oneshot" : "Oneshot: Turns off the LT Switch when it goes into inactive state.",
		"preview" : "Show/hide the LT in the preview window",
		"align_left" : "Left alignment.",
		"align_center" : "Center alignment.",
		"align_right" : "Right alignment.",
		"style" : "Style: Changes the look of the LT.",
		"size" : "Size of the LT.",
		"margin" : "Horizontal and vertical margin.",
		"text_size" : "Ratio between the size of the texts.",
		"line_spacing" : "Space between texts.",
		"font" : "LT Text font.",
		"logo" : "Show/hide the logo image.",
		"logo_size" : "Size of the logo image.",
		"shadow" : "Show/hide shadows.",
		"shadow_opacity" : "Shadows opacity.",
		"fill_colors" : "Enable/disable fill or background colors.",
		"corners" : "Round corners.",
		"borders" : "Enable/disable borders.",
		"borders_thinkness" : "Border thickness.",
		"uppercase" : "Enable/disable uppercase.",
		"bold" : "Enable/disable bold.",
		"clean" : "Clear the text fields and set the logo to default.",
		"autotrigger" : "Autotrigger: Turns on the switch automatically when a slot memory is loaded.",
		"autoload" : "Autoload: Loads automatically the next memory slot every time it goes to the inactive state. Ready to display in the next cycle.",
		"custom_times" : "Show/hide custom time settings.",
		"animation_time" : "Length of the in and out animation.",
		"active_time" : "How long the LT is active.",
		"inactive_time" : "How long the LT is inactive.",
		"preview_window" : "Show/hide preview window.",
		"custom_fonts" : "Add fonts from Google Fonts.",
		"default_logos" : "Change the default logos of each LT.<br>Make sure to copy the logo files into the logos folder.<br>You can use JPG, PNG, TIFF, GIF, etc.<br>With transparency or animated.",
	};

	$("#global-animation-time").attr("title", tooltip.global_animation_time);
	$("#global-active-time").attr("title", tooltip.global_active_time);
	$("#global-inactive-time").attr("title", tooltip.global_inactive_time);
	$("[id^=alt-][id$=-animation-time]").attr("title", tooltip.animation_time);
	$("[id^=alt-][id$=-active-time]").attr("title", tooltip.active_time);
	$("[id^=alt-][id$=-inactive-time]").attr("title", tooltip.inactive_time);
	$("#global-lock-active, [id^=alt-][id$=-lock-active]").parent().attr("title", tooltip.lock_active);
	$("#global-oneshot, [id^=alt-][id$=-oneshot]").parent().attr("title", tooltip.oneshot);

	$("[id^=alt-][id$=-preview]").parent().attr("title", tooltip.preview);
	$("[id^=alt-][id$=-align-left]").next().attr("title", tooltip.align_left);
	$("[id^=alt-][id$=-align-center]").next().attr("title", tooltip.align_center);
	$("[id^=alt-][id$=-align-right]").next().attr("title", tooltip.align_right);
	$("[id^=alt-][id$=-style]").parent().parent().attr("title", tooltip.style);
	$("[id^=alt-][id$=-size]").parent().parent().attr("title", tooltip.size);
	$("[id^=alt-][id$=-margin-h]").parent().parent().attr("title", tooltip.margin);
	$("[id^=alt-][id$=-inverse-ratio]").parent().parent().attr("title", tooltip.text_size);
	$("[id^=alt-][id$=-line-spacing]").parent().parent().attr("title", tooltip.line_spacing);
	$("[id^=alt-][id$=-font]").parent().attr("title", tooltip.font);
	$("[id^=alt-][id$=-logo]").parent().attr("title", tooltip.logo);
	$("[id^=alt-][id$=-logo-size]").parent().attr("title", tooltip.logo_size);
	$("[id^=alt-][id$=-shadows]").parent().attr("title", tooltip.shadow);
	$("[id^=alt-][id$=-shadow-amount]").parent().attr("title", tooltip.shadow_opacity);
	$("[id^=alt-][id$=-background]").parent().attr("title", tooltip.fill_colors);
	$("[id^=alt-][id$=-corners]").parent().parent().attr("title", tooltip.corners);
	$("[id^=alt-][id$=-border-thickness]").parent().attr("title", tooltip.borders);
	$("[id^=alt-][id$=-border-color]").parent().attr("title", tooltip.borders);
	$("[id^=alt-][id$=-border-thickness-amount]").parent().attr("title", tooltip.borders_thinkness);

	$("[id^=alt-][id$=-clean-inputs]").attr("title", tooltip.clean);
	$("[id^=alt-][id$=-autotrigger]").parent().attr("title", tooltip.autotrigger);
	$("[id^=alt-][id$=-autoload]").parent().attr("title", tooltip.autoload);
	$("[id^=alt-][id$=-custom-times]").attr("title", tooltip.custom_times);

	$("#fonts-options").children().first().attr("title", tooltip.custom_fonts);
	$(".logos-options").children().first().attr("title", tooltip.default_logos);
	$("#toggle-preview").attr("title", tooltip.preview_window);

}
	$(document).tooltip({
		show: { delay: 600, duration: 200 },
		open: function(event, ui)
		{
			ui.tooltip.hover(
			function () {
				$(this).fadeTo("slow", 0.2);
			});
		},
		content: function() {
			return $(this).attr("title");
		}
	});
//Read all localstorage data
function getLocalStorage() {
	var a = {};
	for (var i = 0; i < localStorage.length; i++) {
		var k = localStorage.key(i);
		var v = localStorage.getItem(k);
		a[k] = v;
	}
	var s = JSON.stringify(a);
	return s;
}

//Save data to localStorage
function writeLocalStorage(data) {
	var backup = JSON.parse(data.replace(/^\uFEFF/, ""));
	if (!backup || typeof backup !== "object" || Array.isArray(backup)) {
		throw new Error("El archivo debe contener un respaldo de Lower Thirds.");
	}
	var entries = Object.entries(backup);
	if (!entries.length || !entries.every(function(entry) { return typeof entry[1] === "string"; })) {
		throw new Error("El respaldo está vacío o tiene un formato inválido.");
	}
	const ids = readOrder(backup);
	if (!entries.some(([key]) => sectionKey.test(key) || key === "sectionOrder" || key === "sorted" || key.startsWith("global-") || key === "theme")) {
		throw new Error("No se reconoce el respaldo de Lower Thirds.");
	}
	// Missing keys represent defaults, not values from the previous layout.
	entries = entries.filter(([key]) => key !== "sorted" && key !== "sectionOrder");
	entries.push(["sectionOrder", JSON.stringify(ids)]);
	for (const key of Object.keys(localStorage)) {
		if (key === "sorted" || (sectionKey.test(key) && !(key in backup))) entries.unshift([key, null]);
	}
	var previous = entries.map(function(entry) {
		return [entry[0], localStorage.getItem(entry[0])];
	});
	var applied = 0;
	try {
		for (var [key, value] of entries) {
			if (value === null) localStorage.removeItem(key);
			else localStorage.setItem(key, value);
			applied++;
		}
	} catch (error) {
		for (var i = applied - 1; i >= 0; i--) {
			var [key, value] = previous[i];
			if (value === null) localStorage.removeItem(key);
			else localStorage.setItem(key, value);
		}
		throw error;
	}
	location.reload();
}

//Copy all data to clipboard
function exportData() {
	var allData = getLocalStorage();
	document.getElementById("dataInput").value = allData;
	var copyText = document.getElementById("dataInput");

	//Open the Popup "Copied to Clipboard"
	openExportPopup();

	//Select text input and copy to the clipboard
	copyText.select();
	document.execCommand("copy");
}


function loadData () {
	$('.storable').each(function(){
		var id = $(this).attr('id');
		var value = localStorage.getItem(id);
		var default_value = $(this).attr('value');

		if(value) {
			$(this).val(value);
		} else if (default_value) {
			$(this).val(default_value);
		}
	});

	$('.logo-storable').each(function(){
		var id = $(this).attr('id');
		var value = localStorage.getItem(id);
		if(value && value != "undefined" && value != ""){
			$(this).attr('src', value);
		}
	});

	$('.slot-storable').each(function(){
		var id = $(this).attr('id');
		var value = localStorage.getItem(id);

		$(this).text(value);
	});

	$('.checkbox-storable, .radio-storable').each(function(){
                    var id = $(this).attr('id');
		var value = localStorage.getItem(id);

		if (value) {
			$(this).prop('checked', localStorage.getItem(id) === 'true');
		}
                });

	$('.title-storable').each(function(){
		var id = $(this).attr('id');
		var value = localStorage.getItem(id);

		if (value) {
			$(this).text(value);
		}
	});

}

function saveData(scope = $(document)) {
	scope.find('.storable').change(function(){
		refreshData();
		var id = $(this).attr('id');
		var value = $(this).val();
		localStorage.setItem(id, value);
		});

	// Update while input (text or number) is changed
	scope.find(':input[type=text], :input[type=number]').on('input',function(e){
		refreshData();
		var id = $(this).attr('id');
		var value = $(this).val();
		localStorage.setItem(id, value);
	});

	scope.find('.logo-storable').change(function(){
		refreshData();
		var id = $(this).attr('id');
		var value = $(this).attr('src');
		localStorage.setItem(id, value);
	});

	scope.find('.slot-storable, .title-storable').change(function(){
		refreshData();
		var id = $(this).attr('id');
		var value = $(this).text();
		localStorage.setItem(id, value);
	});

	scope.find('.checkbox-storable').change(function(){
		refreshData();
		var id = $(this).attr('id');
		localStorage.setItem(id, $(this).is(':checked'));

		// Check for a twin chekcbox
		if ($(this).hasClass('twin-checkbox')) {
			const twin =$(this).parents('.grid-row').find('.twin-checkbox').not(this);
			id = twin.attr('id');
			localStorage.setItem(id, twin.is(':checked'));
		}
	});

	scope.find('.radio-storable').change(function(){
		refreshData();
		var radio_name = $(this).attr('name');
		$(':input[name=' + radio_name + ']').each(function(){
			var id = $(this).attr('id');
			localStorage.setItem(id, $(this).is(':checked'));
		});
	});

	scope.find('.font-storable, .select-settings-storable').change(function(){
		refreshData();
		var id =  $(this).attr('id');
		localStorage.setItem(id, this.value);
	});

	/**
	 * Indirect changes
 				 */
	scope.find('.number-input button').on('click',function(e){
		// Lanza evento de cambio del input superior
		$(this).parent().find('input').change()
	});

}
function refreshData() {
	checkLogos();
	for (const s of sections.values()) checkSlots(...s.fields);
	function_send();
	checkSwitches();
}

function checkUpdates() {
	checkHotkeys();
	updateHotkeys();
}

applyTooltips();
loadDefaultValues();
loadData();
updateCustomFontList();
refreshData();
checkSwitches();
saveData();
setInterval(() => checkUpdates(), 200);

// Wait document to be ready to do some stuff
$( document ).ready(function() {
	$('#defaultTab').click();
});
