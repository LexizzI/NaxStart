"use strict";

const defaultData = {
    work: { title: "Work", links: [{ name: "Mail", url: "https://mail.google.com", img: "img/mail.png" }, { name: "GitHub", url: "https://github.com", img: "img/github.png" }] },
    social: { title: "Social", links: [{ name: "Youtube", url: "https://youtube.com", img: "img/youtube.png" }] },
    streaming: { title: "Streaming", links: [{ name: "Netflix", url: "https://netflix.com", img: "img/netflix.png" }] }
};

const quotes = [
    "Believe in yourself!", "Stay focused, stay humble.", "Make it happen.", "Small steps every day.",
    "Your only limit is your mind.", "Keep pushing forward.", "Work hard in silence.", "Dream big, do bigger.",
    "Consistency is key.", "Focus on the goal.", "No one is illegal", "Be yourself everyone else is already taken",
    "Per aspera ad astra", "Don't wish it were easier. Wish you were better.", "Never give up, trust your instincts.",
    "Level up!", "If you're encountering enemies, you're going the right way.", "Sometimes, you need to step back to move forward.",
    "Do not be sorry. Be better.", "It’s more important to master the cards you’re holding than to complain about the ones your opponent was dealt.",
    "Praise the Sun!", "The cake is a lie.", "Nothing is true, everything is permitted.", "War... war never changes.",
    "A man chooses, a slave obeys.", "Wake up, Samurai. We have a city to burn.", "Protocol 3: Protect the Pilot.",
    "Hesitation is defeat.", "Hræðsla kømr at óvær, en coratge støðr af várr", "No gods, no masters",
    "Your focus determines your reality.", "It is not the destination that matters. It is the journey.",
    "Talk is cheap. Show me the code.", "It works on my machine.", "First, solve the problem. Then, write the code.",
    "Code never lies, comments sometimes do.", "There is no place like 127.0.0.1.", "Keep calm and git push --force.",
    "Any fool can write code that a computer can understand. Good programmers write code that humans can understand.",
    "Debugging is like being the detective in a crime movie where you are also the murderer.",
    "Sudo make me a sandwich.", "Stay hungry, stay foolish, stay updated.",
    "I can do this all day.", "Whatever it takes.", "I am Iron Man.", "Part of the journey is the end.",
    "With great power comes great responsibility.", "Don't waste it. Don't waste your life.",
    "I love you 3000.", "We are Groot.", "Just because something works, doesn't mean it can't be improved.",
    "Higher, further, faster.", "A thing isn't beautiful because it lasts.",
    "Do or do not. There is no try.", "Never tell me the odds.", "There is no spoon.", "I know kung fu.",
    "All we have to decide is what to do with the time that is given us.", "Not all those who wander are lost.",
    "It's dangerous to go alone! Take this.", "Fear is the mind-killer.",
    "The night is dark and full of terrors.", "Winter is coming.", "Life finds a way."
];

const themes = {
    default: { name: "NaxStart", background: "#282a36", text: "#f5e2f8", primary: "#ff79c6", contrast: "#282a36", contrast2: "#21222c" },
    kerubi: { name: "Kerubi", background: "#0a0412", text: "#e6dcff", primary: "#9d4edd", contrast: "#1f1035", contrast2: "#140824" },
    macos: { name: "macOS Dark", background: "#1e1e1e", text: "#f5f5f7", primary: "#007aff", contrast: "#2d2d2d", contrast2: "#161616" },
    macStudio: { name: "Mac Studio", background: "#1c1c1e", text: "#e3e3e6", primary: "#a3a3a8", contrast: "#2c2c2e", contrast2: "#111112" },
    ubuntu: { name: "Ubuntu", background: "#300a24", text: "#ffffff", primary: "#e95420", contrast: "#5e2750", contrast2: "#2c0720" },
    gruvbox: { name: "Gruvbox", background: "#282828", text: "#ebdbb2", primary: "#fabd2f", contrast: "#3c3836", contrast2: "#1d2021" },
    arch: { name: "Arch Linux", background: "#1793d1", text: "#ffffff", primary: "#333333", contrast: "#0f5f88", contrast2: "#0c4b6c" },
    kali: { name: "Kali Linux", background: "#000000", text: "#ffffff", primary: "#2f8dff", contrast: "#1a1a1a", contrast2: "#0d0d0d" },
    manjaro: { name: "Manjaro", background: "#2d3133", text: "#eeeeee", primary: "#35bf5c", contrast: "#3b444b", contrast2: "#1f2324" },
    dracula: { name: "Dracula", background: "#282a36", text: "#f8f8f2", primary: "#bd93f9", contrast: "#44475a", contrast2: "#191a21" },
    solarized: { name: "Solarized Dark", background: "#002b36", text: "#839496", primary: "#268bd2", contrast: "#073642", contrast2: "#001e26" },
    fedora: { name: "Fedora", background: "#294172", text: "#ffffff", primary: "#ffffff", contrast: "#3c6eb4", contrast2: "#1e2f53" },
    rosepine: { name: "Rosé Pine", background: "#191724", text: "#e0def4", primary: "#eb6f92", contrast: "#1f1d2e", contrast2: "#26233a" },
    tokyoNight: { name: "Tokyo Night", background: "#1a1b26", text: "#a9b1d6", primary: "#7aa2f7", contrast: "#24283b", contrast2: "#414868" },
    nord: { name: "Nord", background: "#2e3440", text: "#eceff4", primary: "#88c0d0", contrast: "#3b4252", contrast2: "#434c5e" },
    catppuccin: { name: "Catppuccin Mocha", background: "#1e1e2e", text: "#cdd6f4", primary: "#cba6f7", contrast: "#181825", contrast2: "#313244" },
    everforest: { name: "Everforest", background: "#2d353b", text: "#d3c6aa", primary: "#a7c080", contrast: "#343f44", contrast2: "#3d484d" },
    cyberpunk: { name: "Cyberpunk 2077", background: "#fdee00", text: "#000000", primary: "#00f0ff", contrast: "#fdee00", contrast2: "#e5d500" },
    fallout: { name: "Vault-Tec", background: "#00204a", text: "#ffcb05", primary: "#ffcb05", contrast: "#00306b", contrast2: "#001a3d" },
    doom: { name: "DOOM Eternal", background: "#0a0a0a", text: "#ff0000", primary: "#ff4500", contrast: "#1a1a1a", contrast2: "#330000" },
    minecraft: { name: "Minecraft Grass", background: "#4d9043", text: "#ffffff", primary: "#795548", contrast: "#3d7335", contrast2: "#2e5728" },
    portal: { name: "Aperture Science", background: "#ffffff", text: "#444444", primary: "#00a4ff", contrast: "#e5e5e5", contrast2: "#cccccc" },
    halo: { name: "Master Chief", background: "#343d28", text: "#d4af37", primary: "#515e41", contrast: "#2a3120", contrast2: "#1e2317" },
    matrix: { name: "Matrix Code", background: "#000000", text: "#00ff41", primary: "#008f11", contrast: "#0d0d0d", contrast2: "#003b00" },
    coffee: { name: "Espresso Roast", background: "#1b1411", text: "#d7baad", primary: "#a67c52", contrast: "#2a1f1b", contrast2: "#120d0b" },
    bubblegum: { name: "Bubblegum Y2K", background: "#ffafcc", text: "#2b2d42", primary: "#ff006e", contrast: "#ffc8dd", contrast2: "#fb6f92" },
    synthwave: { name: "Synthwave Sunset", background: "#2b0b3d", text: "#e0def4", primary: "#f92aad", contrast: "#3d155f", contrast2: "#1a0628" },
    blackPink: { name: "BlackPink", background: "#000000", text: "#ffffff", primary: "#ff5da2", contrast: "#1a1a1a", contrast2: "#111111" },
    neonRose: { name: "Neon Rose", background: "#0a090c", text: "#fde2e4", primary: "#ff007f", contrast: "#1b191d", contrast2: "#141216" },
    sakuraDark: { name: "Sakura Night", background: "#1d1a21", text: "#ffd6e0", primary: "#ff99c8", contrast: "#2a2431", contrast2: "#16131a" },
    cyberDoll: { name: "Cyber Doll", background: "#23001e", text: "#ff00d4", primary: "#ff00d4", contrast: "#380030", contrast2: "#1a0016" }
};

function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
}

function normalizeUserData(value) {
    if (!isRecord(value) || Object.keys(value).length > 100) {
        throw new Error("Configuration must contain up to 100 sections.");
    }

    const normalized = Object.create(null);
    for (const [key, section] of Object.entries(value)) {
        if (!key || key.length > 100 || !isRecord(section) ||
            typeof section.title !== "string" || section.title.length > 200 ||
            !Array.isArray(section.links) || section.links.length > 8) {
            throw new Error("Configuration contains an invalid section.");
        }

        normalized[key] = {
            title: section.title,
            links: section.links.map(link => {
                if (!isRecord(link)) {
                    throw new Error("Configuration contains an invalid link.");
                }
                const image = link.img === undefined ? link.icon : link.img;
                if (typeof link.name !== "string" || link.name.length > 200 ||
                    typeof link.url !== "string" || link.url.length > 2048 ||
                    (image !== undefined &&
                        (typeof image !== "string" || image.length > 5000000 ||
                            (image !== "" && !safeImageURL(image))))) {
                    throw new Error("Configuration contains an invalid link.");
                }
                return { name: link.name, url: link.url, img: image || "" };
            })
        };
    }
    return normalized;
}

function loadUserData() {
    const stored = localStorage.getItem("naxstart_data");
    if (!stored) return defaultData;
    try {
        return normalizeUserData(JSON.parse(stored));
    } catch (error) {
        console.error("Invalid NaxStart configuration in localStorage; using defaults.", error);
        return defaultData;
    }
}

function loadAgendaData() {
    const stored = localStorage.getItem("nax-agenda-data");
    if (!stored) return [];
    try {
        const tasks = JSON.parse(stored);
        if (!Array.isArray(tasks) || tasks.length > 1000) {
            throw new Error("Agenda data must be an array of up to 1000 tasks.");
        }
        return tasks.map(task => {
            if (!isRecord(task) || !Number.isFinite(task.id) ||
                typeof task.title !== "string" || task.title.length > 500) {
                throw new Error("Agenda data contains an invalid task.");
            }
            const desc = task.desc === undefined ? "" : task.desc;
            const date = task.date === undefined ? "" : task.date;
            if (
                typeof desc !== "string" || desc.length > 5000 ||
                typeof date !== "string" || date.length > 40) {
                throw new Error("Agenda data contains an invalid task.");
            }
            return { id: task.id, title: task.title, desc, date };
        });
    } catch (error) {
        console.error("Invalid NaxStart agenda in localStorage; using an empty agenda.", error);
        return [];
    }
}

let userData = loadUserData();
let agendaData = loadAgendaData();
let remindersVisible = true;

function safeLinkURL(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    try {
        const url = new URL(value, window.location.href);
        return url.protocol === "http:" || url.protocol === "https:" ? url.href : "";
    } catch {
        return "";
    }
}

function safeImageURL(value) {
    if (typeof value !== "string" || !value.trim()) return "";
    const source = value.trim();
    if (/^data:image\/[a-z0-9.+-]+;base64,/i.test(source)) return source;
    try {
        const url = new URL(source, window.location.href);
        return url.protocol === "http:" || url.protocol === "https:" ||
            (url.protocol === "file:" && window.location.protocol === "file:")
            ? url.href
            : "";
    } catch {
        return "";
    }
}

function apply_theme(theme) {
    const root = document.documentElement;
    root.style.setProperty("--background", theme.background);
    root.style.setProperty("--text", theme.text);
    root.style.setProperty("--primary", theme.primary);
    root.style.setProperty("--contrast", theme.contrast);
    root.style.setProperty("--contrast2", theme.contrast2);
}

// --- LINKS LOGIC ---
window.updateLink = function(sectionKey, index) {
    const nameVal = document.getElementById(`edit-name-${sectionKey}-${index}`).value;
    const urlVal = document.getElementById(`edit-url-${sectionKey}-${index}`).value;
    const imageInput = document.getElementById(`edit-img-${sectionKey}-${index}`);
    const currentImage = userData[sectionKey].links[index].img || "";
    const imageValue = imageInput.value;
    const image = imageValue === "data:image/... (uploaded)" && currentImage.startsWith("data:image/")
        ? currentImage
        : imageValue;
    userData[sectionKey].links[index] = { name: nameVal, url: urlVal, img: image };
    localStorage.setItem("naxstart_data", JSON.stringify(userData));
    renderLinks();
};

window.uploadLinkImage = function(sectionKey, index, event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;

    if (!file.type.startsWith("image/") &&
        !file.name.match(/\.(png|jpe?g|gif|webp|bmp|svg|ico)$/i)) {
        alert("Please select an image file.");
        input.value = "";
        return;
    }

    const reader = new FileReader();
    reader.onload = () => {
        if (typeof reader.result !== "string" || reader.result.length > 5000000) {
            alert("Could not use this image file. It may be too large.");
            input.value = "";
            return;
        }

        const link = userData[sectionKey].links[index];
        const previousImage = link.img;
        link.img = reader.result;
        try {
            localStorage.setItem("naxstart_data", JSON.stringify(userData));
        } catch (error) {
            link.img = previousImage;
            console.error("Unable to save the uploaded link image.", error);
            alert("Could not save this image. Check available browser storage.");
            input.value = "";
            return;
        }
        input.value = "";
        renderLinks();
        renderSettings();
    };
    reader.onerror = () => {
        console.error("Unable to read the uploaded link image.", reader.error);
        alert("Could not read the selected image file.");
        input.value = "";
    };
    reader.readAsDataURL(file);
};

window.addLinkToSection = function(sectionKey) {
    if (userData[sectionKey].links.length >= 8) {
        alert("Limit of 8 links reached for this section.");
        return;
    }
    // Crear link vacío para editar directamente en la lista
    userData[sectionKey].links.push({ name: "", url: "", img: "" });
    localStorage.setItem("naxstart_data", JSON.stringify(userData));
    renderSettings();
    renderLinks();
};

window.removeLinkFromSection = function(sectionKey, index) {
    userData[sectionKey].links.splice(index, 1);
    localStorage.setItem("naxstart_data", JSON.stringify(userData));
    renderSettings();
    renderLinks();
};

window.updateSectionTitle = function(key) {
    const newTitle = document.getElementById(`edit-section-title-${key}`).value;
    if (!newTitle) return;
    userData[key].title = newTitle;
    localStorage.setItem("naxstart_data", JSON.stringify(userData));
    renderLinks();
};

window.addSection = function() {
    const sectionName = prompt("New Section Title:");
    if (!sectionName) return;
    const key = sectionName.toLowerCase().replace(/\s+/g, '_') + Date.now();
    userData[key] = { title: sectionName, links: [{ name: "", url: "", img: "" }] };
    localStorage.setItem("naxstart_data", JSON.stringify(userData));
    renderLinks();
    renderSettings();
};

window.removeSection = function(key) {
    if (confirm(`Delete entire section "${userData[key].title}"?`)) {
        delete userData[key];
        localStorage.setItem("naxstart_data", JSON.stringify(userData));
        renderLinks();
        renderSettings();
    }
};

window.exportConfig = function() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(userData));
    const dl = document.createElement('a');
    dl.setAttribute("href", dataStr);
    dl.setAttribute("download", "naxstart_backup.json");
    dl.click();
};

window.importConfig = function(event) {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        let importedData;
        try {
            importedData = normalizeUserData(JSON.parse(e.target.result));
        } catch (error) {
            console.error("Unable to import NaxStart configuration.", error);
            alert("Could not import configuration. Please choose a valid NaxStart JSON file.");
            return;
        }
        try {
            localStorage.setItem("naxstart_data", JSON.stringify(importedData));
        } catch (error) {
            console.error("Unable to save imported NaxStart configuration.", error);
            alert("Could not save the imported configuration. Check available browser storage.");
            return;
        }
        userData = importedData;
        location.reload();
    };
    reader.onerror = () => {
        console.error("Unable to read NaxStart configuration file.", reader.error);
        alert("Could not read the configuration file.");
    };
    reader.readAsText(file);
};

// --- AGENDA LOGIC (CORRECTED TO MATCH YOUR HTML) ---
window.saveTask = function() {
    const idField = document.getElementById('task-edit-id');
    const titleField = document.getElementById('task-input-field');
    const descField = document.getElementById('task-desc');
    const dateField = document.getElementById('date-input-field');

    if (!titleField.value) return;

    if (idField.value) {
        // Edit existing
        const task = agendaData.find(t => t.id == idField.value);
        if (task) {
            task.title = titleField.value;
            task.desc = descField.value;
            task.date = dateField.value;
        }
    } else {
        // Add new
        const newTask = {
            id: Date.now(),
            title: titleField.value,
            desc: descField.value,
            date: dateField.value
        };
        agendaData.push(newTask);
    }

    localStorage.setItem('nax-agenda-data', JSON.stringify(agendaData));
    
    idField.value = "";
    titleField.value = "";
    descField.value = "";
    dateField.value = "";
    document.getElementById('task-save-btn').textContent = "Add Entry";

    renderAgenda();
};

window.removeTask = function(id) {
    agendaData = agendaData.filter(t => t.id !== id);
    localStorage.setItem('nax-agenda-data', JSON.stringify(agendaData));
    renderAgenda();
};

window.editTask = function(id) {
    const task = agendaData.find(t => t.id === id);
    if (!task) return;
    
    document.getElementById('task-edit-id').value = task.id;
    document.getElementById('task-input-field').value = task.title;
    document.getElementById('task-desc').value = task.desc;
    document.getElementById('date-input-field').value = task.date || "";
    document.getElementById('task-save-btn').textContent = "Update Entry";
};

function renderAgenda() {
    const sidebarList = document.getElementById('tasks-list');
    const mainArea = document.getElementById('main-reminders-area');
    
    if (sidebarList) {
        sidebarList.replaceChildren();
        agendaData.forEach(task => {
            const item = document.createElement('div');
            item.className = 'task-item';
            const title = document.createElement('div');
            title.style.cssText = "font-weight:bold; color:var(--primary);";
            title.textContent = task.title;

            const description = document.createElement('div');
            description.style.cssText = "font-size:0.75em; opacity:0.7;";
            description.textContent = task.desc;
            item.append(title, description);

            if (task.date) {
                const date = document.createElement('div');
                date.className = 'task-date';
                date.textContent = task.date;
                item.appendChild(date);
            }

            const actions = document.createElement('div');
            actions.style.cssText = "margin-top:8px; display:flex; gap:5px;";
            const editButton = document.createElement('button');
            editButton.type = "button";
            editButton.textContent = "EDIT";
            editButton.style.cssText = "font-size:10px; color:var(--text); background:none; border:1px solid var(--contrast); cursor:pointer; padding:2px 5px;";
            editButton.addEventListener("click", () => window.editTask(task.id));
            const deleteButton = document.createElement('button');
            deleteButton.type = "button";
            deleteButton.textContent = "DEL";
            deleteButton.style.cssText = "font-size:10px; color:var(--primary); background:none; border:1px solid var(--primary); cursor:pointer; padding:2px 5px;";
            deleteButton.addEventListener("click", () => window.removeTask(task.id));
            actions.append(editButton, deleteButton);
            item.appendChild(actions);
            sidebarList.appendChild(item);
        });
    }

    if (mainArea) {
        mainArea.replaceChildren();
        agendaData.forEach(task => {
            const reminder = document.createElement('div');
            reminder.className = 'reminder-card';
            const title = document.createElement('span');
            title.className = 'reminder-title';
            title.textContent = task.title;
            const description = document.createElement('span');
            description.className = 'reminder-desc-text';
            description.textContent = task.desc;
            reminder.append(title, description);
            mainArea.appendChild(reminder);
        });
    }
}

function renderSettings() {
    const container = document.getElementById("settings-controls");
    if (!container) return;
    container.replaceChildren();

    const general = document.createElement("div");
    general.className = "settings-section";
    const generalTitle = document.createElement("div");
    generalTitle.className = "settings-section-title";
    generalTitle.textContent = "General";
    const generalRow = document.createElement("div");
    generalRow.className = "settings-row";

    const createSectionButton = document.createElement("button");
    createSectionButton.type = "button";
    createSectionButton.className = "settings-btn";
    createSectionButton.textContent = "+ CREATE NEW SECTION";
    createSectionButton.addEventListener("click", window.addSection);
    const exportButton = document.createElement("button");
    exportButton.type = "button";
    exportButton.className = "settings-btn secondary";
    exportButton.textContent = "⬇ EXPORT JSON";
    exportButton.addEventListener("click", window.exportConfig);
    const importButton = document.createElement("button");
    importButton.type = "button";
    importButton.className = "settings-btn secondary";
    importButton.textContent = "⬆ IMPORT JSON";
    const importInput = document.createElement("input");
    importInput.type = "file";
    importInput.id = "file-import";
    importInput.className = "settings-input file-input";
    importInput.addEventListener("change", window.importConfig);
    importButton.addEventListener("click", () => importInput.click());
    generalRow.append(createSectionButton, exportButton, importButton, importInput);
    general.append(generalTitle, generalRow);
    container.appendChild(general);

    for (const [key, section] of Object.entries(userData)) {
        const div = document.createElement("div");
        div.className = "settings-section";
        const sectionRow = document.createElement("div");
        sectionRow.className = "settings-row";
        sectionRow.style.marginBottom = "12px";
        const titleInput = document.createElement("input");
        titleInput.type = "text";
        titleInput.id = `edit-section-title-${key}`;
        titleInput.value = section.title;
        titleInput.className = "settings-input";
        titleInput.style.cssText = "flex-grow:1; font-weight:bold; color:var(--primary); border-color:var(--primary);";
        titleInput.addEventListener("input", () => window.updateSectionTitle(key));
        const addLinkButton = document.createElement("button");
        addLinkButton.type = "button";
        addLinkButton.className = "settings-btn";
        addLinkButton.textContent = "+ LINK";
        addLinkButton.addEventListener("click", () => window.addLinkToSection(key));
        const removeSectionButton = document.createElement("button");
        removeSectionButton.type = "button";
        removeSectionButton.className = "settings-btn danger";
        removeSectionButton.textContent = "DEL SEC";
        removeSectionButton.addEventListener("click", () => window.removeSection(key));
        sectionRow.append(titleInput, addLinkButton, removeSectionButton);
        div.appendChild(sectionRow);

        section.links.forEach((link, idx) => {
            const row = document.createElement("div");
            row.className = "settings-row";
            const nameInput = document.createElement("input");
            nameInput.type = "text";
            nameInput.id = `edit-name-${key}-${idx}`;
            nameInput.value = link.name;
            nameInput.placeholder = "Name";
            nameInput.className = "settings-input";
            nameInput.style.flex = "2";
            nameInput.addEventListener("input", () => window.updateLink(key, idx));
            const urlInput = document.createElement("input");
            urlInput.type = "text";
            urlInput.id = `edit-url-${key}-${idx}`;
            urlInput.value = link.url;
            urlInput.placeholder = "URL";
            urlInput.className = "settings-input";
            urlInput.style.flex = "3";
            urlInput.addEventListener("input", () => window.updateLink(key, idx));

            const isBase64Image = link.img && link.img.startsWith("data:image/");
            const imageInput = document.createElement("input");
            imageInput.type = "text";
            imageInput.id = `edit-img-${key}-${idx}`;
            imageInput.value = isBase64Image ? "data:image/... (uploaded)" : (link.img || "");
            imageInput.placeholder = "Icon path or image URL";
            imageInput.className = "settings-input";
            imageInput.style.flex = "2";
            imageInput.addEventListener("input", () => window.updateLink(key, idx));

            const uploadLabel = document.createElement("label");
            uploadLabel.className = "settings-upload-label";
            uploadLabel.appendChild(document.createTextNode("📁 Upload "));
            const uploadInput = document.createElement("input");
            uploadInput.type = "file";
            uploadInput.accept = "image/*";
            uploadInput.className = "settings-input file-input";
            uploadInput.setAttribute("aria-label", `Upload icon for ${link.name || "link"}`);
            uploadInput.addEventListener("change", event => window.uploadLinkImage(key, idx, event));
            uploadLabel.appendChild(uploadInput);

            const removeLinkButton = document.createElement("button");
            removeLinkButton.type = "button";
            removeLinkButton.className = "settings-remove-btn";
            removeLinkButton.textContent = "×";
            removeLinkButton.addEventListener("click", () => window.removeLinkFromSection(key, idx));
            row.append(nameInput, urlInput, imageInput, uploadLabel, removeLinkButton);
            div.appendChild(row);
        });
        container.appendChild(div);
    }
}

function renderLinks() {
    const mainContainer = document.querySelector(".links-block");
    if (!mainContainer) return;
    mainContainer.replaceChildren();
    for (const section of Object.values(userData)) {
        const sectionElement = document.createElement("section");
        sectionElement.className = "link-section";
        const sectionTitle = document.createElement("p");
        sectionTitle.className = "link-section-name";
        sectionTitle.textContent = section.title;
        const grid = document.createElement("div");
        grid.className = "link-section__grid";
        for (const link of section.links) {
            const href = safeLinkURL(link.url);
            if (!href) continue;

            const anchor = document.createElement("a");
            anchor.href = href;
            anchor.target = "_blank";
            anchor.rel = "noopener noreferrer";
            anchor.className = "page-link";
            anchor.title = link.name;

            const imageSource = safeImageURL(link.img);
            if (imageSource) {
                const image = document.createElement("img");
                image.src = imageSource;
                image.alt = link.name;
                image.className = "link-img";
                anchor.appendChild(image);
            } else {
                const placeholder = document.createElement("span");
                placeholder.className = "link-icon-placeholder";
                placeholder.textContent = (link.name || "???").substring(0, 3).toUpperCase();
                anchor.appendChild(placeholder);
            }
            grid.appendChild(anchor);
        }
        sectionElement.append(sectionTitle, grid);
        mainContainer.appendChild(sectionElement);
    }
    setupHoverEffect();
}

window.toggleRemindersVisibility = () => {
    remindersVisible = !remindersVisible;
    const mainArea = document.getElementById('main-reminders-area');
    if (mainArea) mainArea.style.display = remindersVisible ? 'flex' : 'none';
};

window.toggleAgenda = () => document.getElementById('agenda-sidebar').classList.toggle('sidebar-hidden');
window.toggleSettings = () => document.getElementById("settings-panel").classList.toggle("active");

function setupHoverEffect() {
    const links = document.querySelectorAll(".page-link");
    const welcome = document.getElementById("welcomeMessageText");
    links.forEach(l => {
        l.onmouseover = () => { if(welcome) welcome.textContent = l.title || "Link"; };
        l.onmouseout = () => { if(welcome) welcome.textContent = "Welcome to NaxStart"; };
    });
}

document.addEventListener("DOMContentLoaded", () => {
    const themeSelector = document.getElementById("themeSelector");
    if (themeSelector) {
        for (const key in themes) {
            const opt = document.createElement("option");
            opt.value = key; opt.textContent = themes[key].name;
            themeSelector.appendChild(opt);
        }
        themeSelector.onchange = (e) => {
            apply_theme(themes[e.target.value]);
            localStorage.setItem("theme", e.target.value);
        };
        const saved = localStorage.getItem("theme") || "default";
        themeSelector.value = saved;
        apply_theme(themes[saved]);
    }
    const qBox = document.getElementById("quote-box");
    if (qBox) qBox.textContent = quotes[Math.floor(Math.random() * quotes.length)];
    renderLinks();
    renderAgenda();
    renderSettings();
});

document.addEventListener('keydown', (e) => {
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    if (e.key.toLowerCase() === 's') toggleSettings();
});

