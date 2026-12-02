
// ==========================================
// STUDY VAULT - PDF DATABASE
// ==========================================

// Add your PDFs here.
// Keep the PDF files in the same folder as index.html,
// or include the folder name in the file path, e.g. "pdfs/math.pdf".

const materials = [
    {
        title: "English-1 Part-C Suggestion",
        subject: "English-I",
        chapter: "Part-C",
        type: "suggestion",
        file: "english-suggestion.pdf"
    },
    {
        title: "Math Question Paper 1",
        subject: "Mathematics-I",
        chapter: "Question Paper",
        type: "question",
        file: "math-question-1.pdf"
    },
    {
        title: "Physics Question Paper 1",
        subject: "Physics-I",
        chapter: "Question Paper",
        type: "question",
        file: "physics-question-1.pdf"
    },
    {
        title: "Bangla Question Paper",
        subject: "Bangla-I",
        chapter: "Question Paper",
        type: "question",
        file: "bangla-question.pdf"
    },
    {
        title: "Basic Electricity Question Paper",
        subject: "Basic Electricity",
        chapter: "All Chapters",
        type: "question",
        file: "basic-electricity-question-paper.pdf"
    },
];

// ==========================================
// SUBJECT INFORMATION
// ==========================================

const subjects = [
    { name: "Mathematics-I", icon: "📐" },
    { name: "Physics-I", icon: "⚡" },
    { name: "Bangla-I", icon: "📖" },
    { name: "English-I", icon: "🔤" },
    { name: "Computer Office Application", icon: "💻" },
    { name: "Basic Electricity", icon: "🔌" },
    { name: "Engineering Drawing", icon: "✏️" }
];

// ==========================================
// ELEMENTS
// ==========================================

const subjectGrid = document.getElementById("subject-grid");
const materialsGrid = document.getElementById("materials-grid");

const searchInput = document.getElementById("search");
const chapterFilter = document.getElementById("chapter-filter");
const sortSelect = document.getElementById("sort");

const activeLabel = document.getElementById("active-label");
const resultCount = document.getElementById("result-count");

const totalFiles = document.getElementById("total-files");
const typeCount = document.getElementById("type-count");

const emptyMessage = document.getElementById("empty");

const previewModal = document.getElementById("preview-modal");
const previewTitle = document.getElementById("preview-title");
const previewMeta = document.getElementById("preview-meta");
const pdfFrame = document.getElementById("pdf-frame");

const downloadLink = document.getElementById("download-link");
const fallbackOpen = document.getElementById("fallback-open");

// ==========================================
// FILTER STATE
// ==========================================

let selectedSubject = "all";
let selectedType = "all";

// ==========================================
// BUILD SUBJECT CARDS
// ==========================================

function buildSubjects() {
    if (!subjectGrid) return;

    subjectGrid.innerHTML = "";

    subjects.forEach(subject => {
        const count = materials.filter(
            item => item.subject === subject.name
        ).length;

        const card = document.createElement("button");
        card.type = "button";
        card.className = "subject-card";

        card.innerHTML = `
            <span class="subject-icon">${subject.icon}</span>
            <span class="subject-name">${subject.name}</span>
            <span class="subject-count">${count} FILES</span>
        `;

        card.addEventListener("click", () => {
            selectedSubject = subject.name;
            renderMaterials();

            document.querySelector(".library-section")
                ?.scrollIntoView({ behavior: "smooth" });
        });

        subjectGrid.appendChild(card);
    });
}

// ==========================================
// BUILD CHAPTER FILTER
// ==========================================

function buildChapters() {
    if (!chapterFilter) return;

    const chapters = [
        ...new Set(materials.map(item => item.chapter))
    ];

    chapterFilter.innerHTML = `
        <option value="all">All chapters</option>
    `;

    chapters.forEach(chapter => {
        const option = document.createElement("option");
        option.value = chapter;
        option.textContent = chapter;
        chapterFilter.appendChild(option);
    });
}

// ==========================================
// CREATE PDF CARD
// ==========================================

function createMaterialCard(item) {
    const card = document.createElement("article");
    card.className = "material-card";

    const typeLabel = {
        notes: "CLASS NOTES",
        question: "QUESTION PAPER",
        suggestion: "SUGGESTION"
    }[item.type] || "PDF FILE";

    const filePath = encodeURI(item.file);

    card.innerHTML = `
        <div class="material-top">
            <span class="pdf-icon">📄</span>
            <span class="material-type">${typeLabel}</span>
        </div>

        <h3></h3>

        <p class="material-subject"></p>
        <p class="material-chapter"></p>

        <div class="material-actions">
            <button class="view-pdf" type="button">
                VIEW PDF ↗
            </button>

            <a class="download-pdf" href="${filePath}" download>
                DOWNLOAD ↓
            </a>
        </div>
    `;

    // Use textContent for titles and labels.
    card.querySelector("h3").textContent = item.title;
    card.querySelector(".material-subject").textContent = item.subject;
    card.querySelector(".material-chapter").textContent = item.chapter;

    card.querySelector(".view-pdf").addEventListener("click", () => {
        openPreview(item);
    });

    return card;
}

// ==========================================
// RENDER MATERIALS
// ==========================================

function renderMaterials() {
    if (!materialsGrid) return;

    const searchText = searchInput
        ? searchInput.value.toLowerCase().trim()
        : "";

    const chapter = chapterFilter
        ? chapterFilter.value
        : "all";

    let filtered = materials.filter(item => {
        const matchesSubject =
            selectedSubject === "all" ||
            item.subject === selectedSubject;

        const matchesType =
            selectedType === "all" ||
            item.type === selectedType;

        const matchesChapter =
            chapter === "all" ||
            item.chapter === chapter;

        const searchableText = [
            item.title,
            item.subject,
            item.chapter,
            item.type
        ].join(" ").toLowerCase();

        const matchesSearch = searchableText.includes(searchText);

        return (
            matchesSubject &&
            matchesType &&
            matchesChapter &&
            matchesSearch
        );
    });

    // SORTING
    if (sortSelect) {
        if (sortSelect.value === "az") {
            filtered.sort((a, b) =>
                a.title.localeCompare(b.title)
            );
        }

        if (sortSelect.value === "subject") {
            filtered.sort((a, b) =>
                a.subject.localeCompare(b.subject)
            );
        }
    }

    // DISPLAY CARDS
    materialsGrid.innerHTML = "";

    filtered.forEach(item => {
        materialsGrid.appendChild(createMaterialCard(item));
    });

    // RESULT COUNT
    if (resultCount) {
        resultCount.textContent = filtered.length;
    }

    // ACTIVE FILTER LABEL
    if (activeLabel) {
        const subjectLabel = selectedSubject === "all"
            ? "ALL SUBJECTS"
            : selectedSubject.toUpperCase();

        const typeLabel = selectedType === "all"
            ? "EVERYTHING"
            : selectedType.toUpperCase();

        activeLabel.textContent = `${typeLabel} / ${subjectLabel}`;
    }

    // EMPTY STATE
    if (emptyMessage) {
        emptyMessage.classList.toggle(
            "hidden",
            filtered.length !== 0
        );
    }
}

// ==========================================
// PDF PREVIEW
// ==========================================

function openPreview(item) {
    const filePath = encodeURI(item.file);

    if (previewTitle) {
        previewTitle.textContent = item.title;
    }

    if (previewMeta) {
        previewMeta.textContent =
            `${item.subject} • ${item.chapter}`;
    }

    if (pdfFrame) {
        pdfFrame.src = `${filePath}#toolbar=1&navpanes=0`;
    }

    if (downloadLink) {
        downloadLink.href = filePath;
        downloadLink.download = item.file.split("/").pop();
    }

    if (fallbackOpen) {
        fallbackOpen.href = filePath;
    }

    if (previewModal) {
        previewModal.classList.remove("hidden");
        previewModal.classList.add("active");
    }

    document.body.classList.add("modal-open");
}

// ==========================================
// CLOSE PREVIEW
// ==========================================

function closePreview() {
    if (previewModal) {
        previewModal.classList.remove("active");
        previewModal.classList.add("hidden");
    }

    if (pdfFrame) {
        pdfFrame.src = "about:blank";
    }

    document.body.classList.remove("modal-open");
}

document.getElementById("close-preview")
    ?.addEventListener("click", closePreview);

document.getElementById("modal-backdrop")
    ?.addEventListener("click", closePreview);

// ==========================================
// CATEGORY FILTERS
// ==========================================

document.querySelectorAll("[data-kind]").forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll("[data-kind]").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");
        selectedType = button.dataset.kind;

        renderMaterials();
    });
});

// ==========================================
// SEARCH AND FILTERS
// ==========================================

searchInput?.addEventListener("input", renderMaterials);
chapterFilter?.addEventListener("change", renderMaterials);
sortSelect?.addEventListener("change", renderMaterials);

// ==========================================
// RESET FILTERS
// ==========================================

function resetFilters() {
    selectedSubject = "all";
    selectedType = "all";

    if (searchInput) searchInput.value = "";
    if (chapterFilter) chapterFilter.value = "all";

    if (sortSelect) sortSelect.value = "newest";

    document.querySelectorAll("[data-kind]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.kind === "all"
        );
    });

    renderMaterials();
}

document.getElementById("clear-filters")
    ?.addEventListener("click", resetFilters);

document.getElementById("empty-reset")
    ?.addEventListener("click", resetFilters);

// ==========================================
// STATISTICS
// ==========================================

if (totalFiles) {
    totalFiles.textContent = materials.length;
}

if (typeCount) {
    typeCount.textContent = 3;
}

// ==========================================
// KEYBOARD SHORTCUTS
// ==========================================

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closePreview();
    }

    if (
        event.key === "/" &&
        document.activeElement !== searchInput &&
        !event.ctrlKey &&
        !event.altKey &&
        !event.metaKey
    ) {
        event.preventDefault();
        searchInput?.focus();
    }
});

// ==========================================
// START WEBSITE
// ==========================================

buildSubjects();
buildChapters();
renderMaterials();

console.log("STUDY VAULT loaded successfully!");
function showEnglishMaterials() {
    const search = document.getElementById("search");

    search.value = "English";
    search.dispatchEvent(new Event("input"));

    document.querySelector(".library-section")?.scrollIntoView({
        behavior: "smooth"
    });
}
