document.addEventListener("DOMContentLoaded", () => {
    // Top Page Containers
    const homePageView = document.getElementById("home-page-view");
    const courseIntroView = document.getElementById("course-intro-view");
    const courseWorkspaceView = document.getElementById("course-video-view");

    // Dynamic Overview Target Fields
    const pathBadge = document.getElementById("path-badge");
    const pathTitle = document.getElementById("path-title");
    const pathSubtitle = document.getElementById("path-subtitle");
    const pathEngine = document.getElementById("path-engine");
    const sidebarList = document.getElementById("sidebar-dynamic-list");

    // Workspace Content Target Fields
    const codeDisplay = document.getElementById("code-snippet-display");
    const fileNameDisplay = document.getElementById("editor-filename");
    const lessonTitle = document.getElementById("current-lesson-title");
    const lessonDescription = document.getElementById("current-lesson-desc");

    // Header Links
    const brandLogo = document.getElementById("brand-logo");
    const navHome = document.getElementById("nav-home");
    const navWorkspace = document.getElementById("nav-workspace");

    // Navigation Buttons
    const startBtn = document.getElementById("start-learning-btn");
    const backToHomeBtn = document.getElementById("back-to-home-btn");
    const backToIntroBtn = document.getElementById("back-to-intro-btn");

    // Sidebar Data Templates
    const courseData = {
        python: {
            badge: "Backend Automation",
            title: "Mastering Python Engineering",
            subtitle: "Become a proficient backend builder managing dynamic data processing logic.",
            engine: "🐍 Python 3.x Development Setup",
            html: `
                <div class="module-section">
                    <h4 class="module-title">🐍 Track: Fundamentals</h4>
                    <ul class="lessons-list">
                        <li class="lesson-item active" data-file="main.py" data-title="Introduction to Python" data-code='print("Hello World")\n\nuser_name = "Developer"\nprint(f"Welcome back, {user_name}!")' data-desc="Python is an interpreted, high-level language built for extreme code readability structure.">
                            <span class="status-icon">▶</span> Intro to Python
                        </li>
                        <li class="lesson-item" data-file="loops.py" data-title="Python Iterations" data-code='items = ["data1", "data2"]\nfor x in items:\n    print(x)' data-desc="Learn variable indexing loops and sequential execution parameters inside script data arrays.">
                            <span class="status-icon">📝</span> Python Loops
                        </li>
                    </ul>
                </div>`
        },
        java: {
            badge: "Enterprise Infrastructure",
            title: "Java Systems Architecture",
            subtitle: "Build strict object oriented compiled web infrastructures for enterprise scaling.",
            engine: "☕ Java JDK Enterprise Frameworks",
            html: `
                <div class="module-section">
                    <h4 class="module-title">☕ Track: Object Oriented</h4>
                    <ul class="lessons-list">
                        <li class="lesson-item active" data-file="Main.java" data-title="Java Structures" data-code='public class Main {\n    public static void main(String[] args) {\n        System.out.println("Systems Operational.");\n    }\n}' data-desc="Understand compilation steps, system arrays, class architectures, and entry points.">
                            <span class="status-icon">▶</span> Java Foundations
                        </li>
                        <li class="lesson-item" data-file="Car.java" data-title="OOP Encapsulations" data-code='public class Car {\n    private String model;\n    public Car(String m) {\n        this.model = m;\n    }\n}' data-desc="Deep dive into private variable access bindings and constructor classes.">
                            <span class="status-icon">📝</span> Java OOP Basics
                        </li>
                    </ul>
                </div>`
        }
    };

    // --- 1. Home Page Track Selection Logic ---
    document.querySelectorAll(".select-track-btn").forEach(button => {
        button.addEventListener("click", (e) => {
            e.preventDefault();
            const chosenTrack = button.getAttribute("data-track");
            const data = courseData[chosenTrack];

            if (data) {
                // Set content details dynamically based on chosen track
                if (pathBadge) pathBadge.textContent = data.badge;
                if (pathTitle) pathTitle.textContent = data.title;
                if (pathSubtitle) pathSubtitle.textContent = data.subtitle;
                if (pathEngine) pathEngine.textContent = data.engine;
                if (sidebarList) sidebarList.innerHTML = data.html;

                // Initialize default text inside workspace editor
                if (fileNameDisplay) fileNameDisplay.textContent = "...";
                if (codeDisplay) codeDisplay.textContent = 'print("Select a lesson from the sidebar.");';
                if (lessonTitle) lessonTitle.textContent = "Workspace Activated";
                if (lessonDescription) lessonDescription.textContent = "Choose a lesson task structure from the sidebar modules listing.";

                // Wire up click events for the new sidebar items
                bindSidebarClickEvents();

                // Transition screen views
                switchView(courseIntroView);
            }
        });
    });

    // --- 2. Button Navigation Controls ---
    if (backToHomeBtn) {
        backToHomeBtn.addEventListener("click", () => switchView(homePageView));
    }

    if (startBtn) {
        startBtn.addEventListener("click", () => {
            switchView(courseWorkspaceView);
            // Auto-trigger the first lesson highlight
            const currentActiveItem = sidebarList?.querySelector(".lesson-item.active");
            if (currentActiveItem) currentActiveItem.click();
        });
    }

    if (backToIntroBtn) {
        backToIntroBtn.addEventListener("click", () => switchView(courseIntroView));
    }

    // --- 3. Global Header Navigation ---
    if (brandLogo) brandLogo.addEventListener("click", () => switchView(homePageView));
    if (navHome) navHome.addEventListener("click", () => switchView(homePageView));

    if (navWorkspace) {
        navWorkspace.addEventListener("click", () => {
            if (sidebarList && sidebarList.children.length > 0) {
                switchView(courseWorkspaceView);
            } else {
                alert("Please select a Python or Java development track from the home view first!");
            }
        });
    }

    // --- Helper Functions ---
    function switchView(targetView) {
        // Hide all views safely
        homePageView?.classList.add("hidden");
        courseIntroView?.classList.add("hidden");
        courseWorkspaceView?.classList.add("hidden");

        // Show target view
        targetView?.classList.remove("hidden");

        // Update active nav highlights
        if (targetView === homePageView) {
            navHome?.classList.add("active");
            navWorkspace?.classList.remove("active");
        } else if (targetView === courseWorkspaceView) {
            navHome?.classList.remove("active");
            navWorkspace?.classList.add("active");
        }
    }

    function bindSidebarClickEvents() {
        if (!sidebarList) return;
        const items = sidebarList.querySelectorAll(".lesson-item");
        items.forEach(item => {
            item.addEventListener("click", () => {
                sidebarList.querySelector(".lesson-item.active")?.classList.remove("active");
                item.classList.add("active");

                // Update content fields inside the terminal sandbox area
                if (fileNameDisplay) fileNameDisplay.textContent = item.getAttribute("data-file");
                if (codeDisplay) codeDisplay.textContent = item.getAttribute("data-code");
                if (lessonTitle) lessonTitle.textContent = item.getAttribute("data-title");
                if (lessonDescription) lessonDescription.textContent = item.getAttribute("data-desc");
            });
        });
    }
});